"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoInputProcessorFirstPerson = void 0;
const PhotoInputProcessorBase_1 = require("./PhotoInputProcessorBase");
class PhotoInputProcessorFirstPerson extends PhotoInputProcessorBase_1.PhotoInputProcessorBase
{
    Process(s, o, e)
    {
        super.Process(s, o, e);
        e.MoveForward = 0;
        e.MoveRight = 0;
        e.MoveUp = 0
    }
}
exports.PhotoInputProcessorFirstPerson = PhotoInputProcessorFirstPerson;
//# sourceMappingURL=PhotoInputProcessorFirstPerson.js.map
