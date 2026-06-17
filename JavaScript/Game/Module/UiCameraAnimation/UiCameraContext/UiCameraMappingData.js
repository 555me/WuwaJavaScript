"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.UiCameraMappingData = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
UiCameraAnimationManager_1 = require("../UiCameraAnimationManager");
class UiCameraMappingData
{

    constructor(i, t)
    {

        this.WDe = i.ViewName;
        this.Lo = i;
        this.IsChildView = t
    }
    GetUiCameraMappingConfig()
    {

        return this.Lo
    }
    GetSourceHandleName()
    {

        var i, t, e;
        if (this.Lo) return t = this.Lo.BodyTargetType;
        i = this.Lo.DefaultUiCameraSettingsName;
        0 === t || !(t = UiCameraAnimationManager_1.UiCameraAnimationManager.GetTargetBodyKey(t)) || !(e = this.Lo.BodyCameraSettingsNameMap) || (e = e.get(t), StringUtils_1.StringUtils.IsEmpty(e)) ? i : e
    }
    GetTargetBodyKey()
    {

        if (this.Lo)
        {

            var i = this.Lo.BodyTargetType;
            i = UiCameraAnimationManager_1.UiCameraAnimationManager.GetTargetBodyKey(i);
            if (i) return i
        }
    }
    CanPushCameraHandle()
    {

        var i;
        return !!this.Lo && "None" !== (i = this.Lo.DefaultUiCameraSettingsName) && !StringUtils_1.StringUtils.IsEmpty(i)
    }
    GetToBlendName(i)
    {

        var t = this.Lo.UiCameraBlendNameMap;
        return !t || (t = t.get(i), StringUtils_1.StringUtils.IsEmpty(t)) ? this.Lo.DefaultCameraBlendName : t
    }
    GetUiCameraDelayTime()
    {

        return this.Lo.UiCameraDelayTime
    }
    GetViewName()
    {

        return this.WDe
    }
}
exports.UiCameraMappingData = UiCameraMappingData;
//# sourceMappingURL=UiCameraMappingData.js.map
