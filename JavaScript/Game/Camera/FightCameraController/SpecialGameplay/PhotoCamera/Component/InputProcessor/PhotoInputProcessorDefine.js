"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.photoInputProcessorMap = void 0;
const PhotoInputProcessorBase_1 = require("./PhotoInputProcessorBase");
PhotoInputProcessorFirstPerson_1 = require("./PhotoInputProcessorFirstPerson");
PhotoInputProcessorSelfie_1 = require("./PhotoInputProcessorSelfie");
exports.photoInputProcessorMap = new Map([[0, PhotoInputProcessorBase_1.PhotoInputProcessorBase], [1, PhotoInputProcessorSelfie_1.PhotoInputProcessorSelfie], [2, PhotoInputProcessorFirstPerson_1.PhotoInputProcessorFirstPerson], [3, PhotoInputProcessorBase_1.PhotoInputProcessorBase]]);
//# sourceMappingURL=PhotoInputProcessorDefine.js.map
