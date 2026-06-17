"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PrePhysicsSequenceConfig = exports.PlayRateStruct = exports.TransitStruct = void 0;
const CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
class TransitStruct
{

    constructor(t = 0; s = void 0; i = void 0; e = void 0; o = !1; r = void 0)
    {

        this.TransitType = 0;
        this.Duration = void 0;
        this.TransitFadeIn = void 0;
        this.TransitFadeOut = void 0;
        this.IsValid = void 0;
        this.Mask = void 0;
        this.TransitType = t;
        this.Duration = s;
        this.TransitFadeIn = i;
        this.TransitFadeOut = e;
        this.IsValid = o;
        this.Mask = r
    }
}
exports.TransitStruct = TransitStruct;
class PlayRateStruct
{

    constructor(t = 1; s = 0; i = 0; e = 0)
    {

        this.PlayRateAbs = t;
        this.EaseType = s;
        this.EaseDuration = i;
        this.EaseExponent = e
    }
}
exports.PlayRateStruct = PlayRateStruct;
class PrePhysicsSequenceConfig
{

    static Check(t)
    {

        var s;
        return !!t && (this.gU || ((s = CommonParamById_1.configCommonParamById.GetStringArrayConfig("UpdateAnimRefLevelSequencePaths")) && s.forEach(t =>
        {

            this.sYo.add(t)
        }); this.gU = !0); this.sYo.has(t))
    }
}(exports.PrePhysicsSequenceConfig = PrePhysicsSequenceConfig).sYo = new Set;
PrePhysicsSequenceConfig.gU = !1;
//# sourceMappingURL=RefCompDefine.js.map
