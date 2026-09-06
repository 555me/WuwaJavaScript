"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.IAiAkiExcelService = exports.AiAkiExcelUnsupportedFieldError = exports.AiAkiExcelFieldPathError = void 0;
const Instantiation_1 = require("../../Common/Instantiation/Instantiation");
class AiAkiExcelFieldPathError extends Error
{
    constructor(r)
    {
        super("字段路径不存在: " + r);
        this.name = "AiAkiExcelFieldPathError"
    }
}
exports.AiAkiExcelFieldPathError = AiAkiExcelFieldPathError;
class AiAkiExcelUnsupportedFieldError extends Error
{
    constructor(r)
    {
        super("字段不是 AkiExcel 值源: " + r);
        this.name = "AiAkiExcelUnsupportedFieldError"
    }
}
exports.AiAkiExcelUnsupportedFieldError = AiAkiExcelUnsupportedFieldError;
exports.IAiAkiExcelService = (0, Instantiation_1.createDecorator)("IAiAkiExcelService");
//# sourceMappingURL=IAiAkiExcelService.js.map
