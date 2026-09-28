"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InviteNewbieProtocolContext = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
H5CircumUrlById_1 = require("../../../../../../Core/Define/ConfigQuery/H5CircumUrlById");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ActivityData_1 = require("../../../ActivityData");
CLICKKEY = 1;
class InviteNewbieProtocolContext extends ActivityData_1.ActivityBaseData
{
    constructor(e)
    {
        super();
        this.Kk1 = void 0;
        this.wer = !1;
        this.NWu = !1;
        this.RewardClaimState = !1;
        this.Score = 0;
        this.AttachedModel = void 0;
        this.AttachedModel = e
    }
    get InviteCode()
    {
        return this.Kk1
    }
    set InviteCode(e)
    {
        this.Kk1 = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.InviteNewbieInviteCodeChanged, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("InviteNewbie", 65, "邀请码变更", ["InviteCode", e])
    }
    Dispose()
    {}
    GetExDataFinishShowState()
    {
        return this.RewardClaimState
    }
    PhraseEx(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InviteNewbie", 65, "解析邀请新人活动数据", ["ActivityData", e]);
        e = e.KRc;
        void 0 !== e && (this.InviteCode = e.XRc; this.Score = e.SMs; this.RewardClaimState = e.EB0; this.ChangeServerRedDotState(e.qKc))
    }
    get BgPath()
    {
        var e = this.Id;
        return H5CircumUrlById_1.configH5CircumUrlById.GetConfig(e)?.BgPath
    }
    SetCurrentLoginClickState(e)
    {
        this.NWu = e
    }
    GetClickRedDotState()
    {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, CLICKKEY, 0, 0)
    }
    SaveClickRedDotState()
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, CLICKKEY, 0, 0, 1)
    }
    ChangeServerRedDotState(e)
    {
        this.wer = e
    }
    GetExDataRedPointShowState()
    {
        return this.GetClickRedDotState() || this.wer && !this.NWu
    }
}
exports.InviteNewbieProtocolContext = InviteNewbieProtocolContext;
//# sourceMappingURL=InviteNewbieProtocolContext.js.map
