"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.IAiSchemeService = exports.AiFieldValueTypeError = exports.AiFieldPathNotFoundError = void 0;
const Instantiation_1 = require("../../Common/Instantiation/Instantiation");
class AiFieldPathNotFoundError extends Error
{
    constructor(r)
    {
        super("字段路径不存在或不允许写入: " + r);
        this.name = "AiFieldPathNotFoundError"
    }
}
exports.AiFieldPathNotFoundError = AiFieldPathNotFoundError;
class AiFieldValueTypeError extends Error
{
    constructor(r, t)
    {
        super(`字段 ${r} 的值类型错误，期望 ` + t);
        this.name = "AiFieldValueTypeError"
    }
}
exports.AiFieldValueTypeError = AiFieldValueTypeError;
exports.IAiSchemeService = (0, Instantiation_1.createDecorator)("IAiSchemeService");
//# sourceMappingURL=IAiSchemeService.js.map
