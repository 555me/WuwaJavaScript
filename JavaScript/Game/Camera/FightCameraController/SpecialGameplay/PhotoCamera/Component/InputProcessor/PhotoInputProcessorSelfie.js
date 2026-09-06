"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoInputProcessorSelfie = void 0;
const PhotoInputProcessorBase_1 = require("./PhotoInputProcessorBase");
class PhotoInputProcessorSelfie extends PhotoInputProcessorBase_1.PhotoInputProcessorBase
{
    Process(o, e, s)
    {
        super.Process(o, e, s);
        s.MoveForward = 0;
        s.MoveRight = 0;
        s.MoveUp = 0
    }
}
exports.PhotoInputProcessorSelfie = PhotoInputProcessorSelfie;
//# sourceMappingURL=PhotoInputProcessorSelfie.js.map
