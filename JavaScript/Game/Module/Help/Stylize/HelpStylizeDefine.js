"use strict";
var EHelpStylizeType;

function createDefaultRecord(t)
{

    const l = {};
    return Object.values(EHelpStylizeType).forEach(e =>
    {

        l[e] = t
    }), l
}
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.helpStylizeType2PopFrameType = exports.helpPopUpViewStylizeMap = exports.EHelpStylizeType = void 0,
    function (e)
    {

        e[e.None = 0] = "None";
        e[e.FloroRanch = 1] = "FloroRanch";
        e[e.Pinball = 2] = "Pinball"
    }(EHelpStylizeType = exports.EHelpStylizeType || (exports.EHelpStylizeType = {}));
const defaultPopFrameTypeMap = createDefaultRecord(void 0);
defaultStylizeMap = createDefaultRecord("HelpView");
exports.helpPopUpViewStylizeMap = {

    ...defaultStylizeMap,
    [EHelpStylizeType.FloroRanch]: "FloroRanchHelpView",
    [EHelpStylizeType.Pinball]: "PinballMainHelpView"
};
exports.helpStylizeType2PopFrameType = {

    ...defaultPopFrameTypeMap,
    [EHelpStylizeType.Pinball]: 14
};
//# sourceMappingURL=HelpStylizeDefine.js.map
