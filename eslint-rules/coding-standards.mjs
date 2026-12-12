/**
 * Custom ESLint plugin untuk standar pengkodean proyek NADIKA Coffee & Eatery:
 * 1. require-declaration-semicolon : Wajib titik koma (;) di ujung interface, function, class, dan properti type/interface.
 * 2. import-group-spacing          : Pisahkan import eksternal (library) dan internal (@/ atau ./) dengan tepat 1 baris kosong.
 * 3. import-padding-after          : Beri jarak tepat 2 baris kosong antara area import dan kode utama.
 */

const getEol = (sourceCode) => {
  return sourceCode.text.includes("\r\n") ? "\r\n" : "\n";
};

const getImportGroup = (importNode) => {
  const source = importNode.source?.value;

  if (typeof source !== "string") {
    return "external";
  }

  if (source.startsWith("@/") || source.startsWith(".")) {
    return "internal";
  }

  return "external";
};

const requireDeclarationSemicolonRule = {
  meta: {
    type: "layout",
    docs: {
      description:
        "Wajibkan titik koma (;) di ujung deklarasi function, interface, class, serta setiap properti interface/type.",
    },
    fixable: "code",
    schema: [],
    messages: {
      missingDeclarationSemicolon:
        "Deklarasi {{kind}} wajib diakhiri titik koma (;).",
      missingMemberSemicolon:
        "Anggota {{kind}} wajib diakhiri titik koma (;).",
    },
  },
  create(context) {
    const sourceCode = context.sourceCode;

    const checkBlockDeclaration = (node, kind) => {
      const lastToken = sourceCode.getLastToken(node);

      if (!lastToken || lastToken.value === ";") {
        return;
      }

      const targetNode =
        node.parent &&
        (node.parent.type === "ExportNamedDeclaration" ||
          node.parent.type === "ExportDefaultDeclaration")
          ? node.parent
          : node;

      const nextToken = sourceCode.getTokenAfter(targetNode);

      if (!nextToken || nextToken.value !== ";") {
        context.report({
          node: lastToken,
          messageId: "missingDeclarationSemicolon",
          data: { kind },
          fix(fixer) {
            return fixer.insertTextAfter(targetNode, ";");
          },
        });
      }
    };

    const checkTypeMember = (node, kind) => {
      const lastToken = sourceCode.getLastToken(node);

      if (!lastToken || lastToken.value === ";") {
        return;
      }

      context.report({
        node: lastToken,
        messageId: "missingMemberSemicolon",
        data: { kind },
        fix(fixer) {
          if (lastToken.value === ",") {
            return fixer.replaceText(lastToken, ";");
          }

          return fixer.insertTextAfter(lastToken, ";");
        },
      });
    };

    return {
      FunctionDeclaration(node) {
        if (!node.body) {
          return;
        }

        checkBlockDeclaration(node, "function");
      },
      TSInterfaceDeclaration(node) {
        checkBlockDeclaration(node, "interface");
      },
      ClassDeclaration(node) {
        checkBlockDeclaration(node, "class");
      },
      TSPropertySignature(node) {
        checkTypeMember(node, "properti interface/type");
      },
      TSMethodSignature(node) {
        checkTypeMember(node, "method interface/type");
      },
      TSIndexSignature(node) {
        checkTypeMember(node, "index signature");
      },
      TSCallSignatureDeclaration(node) {
        checkTypeMember(node, "call signature");
      },
      TSConstructSignatureDeclaration(node) {
        checkTypeMember(node, "construct signature");
      },
    };
  },
};

const importGroupSpacingRule = {
  meta: {
    type: "layout",
    docs: {
      description:
        "Kelompokkan import library eksternal di atas dan import internal proyek di bawah, dipisahkan tepat 1 baris kosong.",
    },
    fixable: "code",
    schema: [],
    messages: {
      externalBeforeInternal:
        "Import library eksternal harus diletakkan sebelum import internal proyek.",
      requireBlankLineBetweenGroups:
        "Harus ada tepat 1 baris kosong antara grup import eksternal dan import internal proyek.",
      noBlankLineWithinGroup:
        "Tidak boleh ada baris kosong di dalam grup import yang sama.",
    },
  },
  create(context) {
    const sourceCode = context.sourceCode;

    return {
      Program(programNode) {
        const imports = programNode.body.filter(
          (node) => node.type === "ImportDeclaration"
        );

        if (imports.length < 2) {
          return;
        }

        const eol = getEol(sourceCode);

        // 1. Cek urutan: semua import eksternal harus sebelum internal
        let seenInternal = false;
        let outOfOrderNode = null;

        for (const imp of imports) {
          const group = getImportGroup(imp);

          if (group === "internal") {
            seenInternal = true;
          } else if (seenInternal) {
            outOfOrderNode = imp;
            break;
          }
        }

        if (outOfOrderNode) {
          const firstImport = imports[0];
          const lastImport = imports[imports.length - 1];
          const externalTexts = imports
            .filter((imp) => getImportGroup(imp) === "external")
            .map((imp) => sourceCode.getText(imp));
          const internalTexts = imports
            .filter((imp) => getImportGroup(imp) === "internal")
            .map((imp) => sourceCode.getText(imp));

          const hasCommentsInsideBlock =
            sourceCode.getCommentsInside(programNode).some(
              (comment) =>
                comment.range[0] > firstImport.range[0] &&
                comment.range[1] < lastImport.range[1]
            );

          context.report({
            node: outOfOrderNode,
            messageId: "externalBeforeInternal",
            fix: hasCommentsInsideBlock
              ? null
              : (fixer) => {
                  const reordered = [
                    externalTexts.join(eol),
                    internalTexts.join(eol),
                  ]
                    .filter(Boolean)
                    .join(eol + eol);

                  return fixer.replaceTextRange(
                    [firstImport.range[0], lastImport.range[1]],
                    reordered
                  );
                },
          });

          return;
        }

        // 2. Cek jarak baris kosong antar pasangan import berurutan
        for (let i = 0; i < imports.length - 1; i += 1) {
          const prev = imports[i];
          const curr = imports[i + 1];

          const commentsBetween = sourceCode.getCommentsBefore(curr).filter(
            (comment) => comment.range[0] >= prev.range[1]
          );
          const hasStandaloneComment = commentsBetween.some(
            (comment) => comment.loc.start.line > prev.loc.end.line
          );

          if (hasStandaloneComment) {
            continue;
          }

          let prevAnchorEnd = prev.range[1];
          let prevAnchorEndLine = prev.loc.end.line;

          for (const comment of commentsBetween) {
            if (comment.loc.start.line === prevAnchorEndLine) {
              prevAnchorEnd = comment.range[1];
              prevAnchorEndLine = comment.loc.end.line;
            }
          }

          const prevGroup = getImportGroup(prev);
          const currGroup = getImportGroup(curr);
          const expectedBlankLines =
            prevGroup === "external" && currGroup === "internal" ? 1 : 0;
          const actualBlankLines = curr.loc.start.line - prevAnchorEndLine - 1;

          if (actualBlankLines !== expectedBlankLines) {
            context.report({
              node: curr,
              messageId:
                expectedBlankLines === 1
                  ? "requireBlankLineBetweenGroups"
                  : "noBlankLineWithinGroup",
              fix(fixer) {
                return fixer.replaceTextRange(
                  [prevAnchorEnd, curr.range[0]],
                  eol.repeat(expectedBlankLines + 1)
                );
              },
            });
          }
        }
      },
    };
  },
};

const importPaddingAfterRule = {
  meta: {
    type: "layout",
    docs: {
      description:
        "Wajibkan jarak tepat 2 baris kosong antara area import dan awal kode utama.",
    },
    fixable: "whitespace",
    schema: [],
    messages: {
      requireTwoBlankLinesAfterImports:
        "Area import harus berjarak tepat 2 baris kosong ke kode utama (ditemukan {{actual}} baris kosong).",
    },
  },
  create(context) {
    const sourceCode = context.sourceCode;

    return {
      Program(programNode) {
        const imports = programNode.body.filter(
          (node) => node.type === "ImportDeclaration"
        );

        if (imports.length === 0) {
          return;
        }

        const lastImport = imports[imports.length - 1];
        let anchorEnd = lastImport.range[1];
        let anchorEndLine = lastImport.loc.end.line;
        let nextToken = sourceCode.getTokenAfter(lastImport, {
          includeComments: true,
        });

        while (nextToken && nextToken.loc.start.line === anchorEndLine) {
          anchorEnd = nextToken.range[1];
          anchorEndLine = nextToken.loc.end.line;
          nextToken = sourceCode.getTokenAfter(nextToken, {
            includeComments: true,
          });
        }

        if (!nextToken) {
          return;
        }

        const actualBlankLines = nextToken.loc.start.line - anchorEndLine - 1;

        if (actualBlankLines !== 2) {
          const eol = getEol(sourceCode);
          const nextLineStart = sourceCode.getIndexFromLoc({
            line: nextToken.loc.start.line,
            column: 0,
          });
          const indent = sourceCode.text.slice(
            nextLineStart,
            nextToken.range[0]
          );

          context.report({
            node: lastImport,
            messageId: "requireTwoBlankLinesAfterImports",
            data: { actual: String(Math.max(0, actualBlankLines)) },
            fix(fixer) {
              return fixer.replaceTextRange(
                [anchorEnd, nextToken.range[0]],
                eol.repeat(3) + indent
              );
            },
          });
        }
      },
    };
  },
};

const nadikaCodingStandardsPlugin = {
  meta: {
    name: "nadika-coding-standards",
    version: "1.0.0",
  },
  rules: {
    "require-declaration-semicolon": requireDeclarationSemicolonRule,
    "import-group-spacing": importGroupSpacingRule,
    "import-padding-after": importPaddingAfterRule,
  },
};

export default nadikaCodingStandardsPlugin;
