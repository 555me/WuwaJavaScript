"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonH5Data = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
H5JumpActivityById_1 = require("../../../../../Core/Define/ConfigQuery/H5JumpActivityById");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
CLICKKEY = 1;
class CommonH5Data extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.GmUrl = void 0;
        this.wer = !1;
        this.NWu = !1;
        this.Iq0 = !1
    }
    PhraseEx(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 28, "解析通用H5活动数据", ["ActivityData", t]);
        t = t.f4f;
        void 0 !== t && (this.ChangeServerRedDotState(t.qKc); this.Iq0 = t.EB0)
    }
    GetBgPrefabPath()
    {
        return H5JumpActivityById_1.configH5JumpActivityById.GetConfig(this.Id)?.BgPath ?? ""
    }
    ChangeServerRedDotState(t)
    {
        this.wer = t
    }
    GetRewardClaimState()
    {
        return this.Iq0
    }
    GetClickRedDotState()
    {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, CLICKKEY, 0, 0)
    }
    SetCurrentLoginClickState(t)
    {
        this.NWu = t
    }
    SaveClickRedDotState()
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, CLICKKEY, 0, 0, 1)
    }
    GetExDataRedPointShowState()
    {
        return this.GetClickRedDotState() || this.wer && !this.NWu
    }
    GetExDataFinishShowState()
    {
        return this.Iq0
    }
    GetRootUrl()
    {
        var t;
        return void 0 !== this.GmUrl && "" !== this.GmUrl ? this.GmUrl : (t = H5JumpActivityById_1.configH5JumpActivityById.GetConfig(this.Id), ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfGlobalSdk() ? t?.OverseaRootUrl : t?.CNRootUrl)
    }
}
exports.CommonH5Data = CommonH5Data;
//# sourceMappingURL=CommonH5Data.js.map
