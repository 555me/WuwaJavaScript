"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSelfieTeamHelper = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
class PhotoSelfieTeamHelper
{
    static async EnterSelfPortrait()
    {
        var e = this.PUv();
        return void 0 !== e && ModelManager_1.ModelManager.RoleModel.IsMainRole(e) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:当前已是主角,跳过切换请求", ["CurrentRoleId", e]), ControllerHolder_1.ControllerHolder.PhotographController.SetSelfPortraitSwitchedRole(!1), !0) : (e = await this.DAM(Protocol_1.Aki.Protocol.MMS.Proto_SelfPortraitEnter), ControllerHolder_1.ControllerHolder.PhotographController.SetSelfPortraitSwitchedRole(e), e)
    }
    static async ExitSelfPortrait()
    {
        var e;
        return ControllerHolder_1.ControllerHolder.PhotographController.GetSelfPortraitSwitchedRole() ? (e = ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType) !== Protocol_1.Aki.Protocol.Z7s.Proto_SelfPortrait ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:已不在自拍编队,跳过退出请求", ["CurrentGroupType", e]), ControllerHolder_1.ControllerHolder.PhotographController.SetSelfPortraitSwitchedRole(!1), !0) : ((e = await this.DAM(Protocol_1.Aki.Protocol.MMS.Proto_SelfPortraitExit)) && ControllerHolder_1.ControllerHolder.PhotographController.SetSelfPortraitSwitchedRole(!1), e) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:进入时未切人,跳过退出请求"), !0)
    }
    static PUv()
    {
        var e = ModelManager_1.ModelManager.PlayerInfoModel?.GetId();
        return void 0 === e ? void 0 : ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(e)?.GetCurrentGroup()?.GetCurrentRole()?.RoleId
    }
    static async DAM(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:发送状态请求", ["State", e]);
        const t = new ChangeRoleWaiter(e);
        var o = t.StartWait();
        e = Protocol_1.Aki.Protocol.vMS.create(
        {
            Y4n: e
        });
        return ControllerHolder_1.ControllerHolder.PhotographController.MarkSelfPortraitSwitching(), Net_1.Net.Call(29577, e; e =>
        {
            e ? e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeScrollingTipsView(e.G9n, []), ControllerHolder_1.ControllerHolder.PhotographController.UnmarkSelfPortraitSwitching(), t.FinishWait(!1)) : t.RestartTimeout() : (ControllerHolder_1.ControllerHolder.PhotographController.UnmarkSelfPortraitSwitching(), t.FinishWait(!1))
        }), o
    }
}
exports.PhotoSelfieTeamHelper = PhotoSelfieTeamHelper;
class SettleWaiter
{
    constructor(e)
    {
        this.vJ = e;
        this.yUe = !1;
        this.rqo = void 0;
        this.u7C = void 0;
        this.diE = (e, t) =>
        {
            t || this.$ne("自拍切主角:新角色已落地,解除切换标记")
        };
        this.miE = () =>
        {
            this.$ne("自拍切主角:等待新角色落地超时")
        }
    }
    Start()
    {
        ModelManager_1.ModelManager.PhotographModel.IsOpenPhotograph ? this.paE() || TimerSystem_1.TimerSystem.Next(() =>
        {
            this.vaE()
        }) : this.$ne()
    }
    vaE()
    {
        this.paE() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:换人后延迟挂上空中Tag,继续等落地") : this.$ne()
    }
    paE()
    {
        var e = this.vJ.Entity?.GetComponent(229);
        t = 40422668;
        return !(!e || !e.HasTag(t) || (this.rqo = e.ListenForTagAddOrRemove(t; this.diE); this.u7C = TimerSystem_1.TimerSystem.Delay(this.miE, CommonParamById_1.configCommonParamById.GetIntConfig("SELFIE_CHANGE_ROLE_SETTLE_TIMEOUT_MS") ?? 3e3, void 0, "PhotoSelfieTeamHelper.SettleWaiter"), 0))
    }
    $ne(e)
    {
        this.yUe || (this.yUe = !0; this.rqo?.EndTask(); this.rqo = void 0; this.u7C && (TimerSystem_1.TimerSystem.Remove(this.u7C); this.u7C = void 0), ControllerHolder_1.ControllerHolder.PhotographController.UnmarkSelfPortraitSwitching(), ModelManager_1.ModelManager.PhotographModel.IsOpenPhotograph && (void 0 !== e && Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, e), (e = this.vJ.Entity?.GetComponent(229))?.HasTag(40422668)) && (e.HasTag(-1267021124) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:解除标记时悬浮近地,忽略空中Tag") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:解除标记时仍在空中,补触发未落地处理"), ControllerHolder_1.ControllerHolder.PhotographController.OnSelfPortraitSettleTimeout())))
    }
}
class ChangeRoleWaiter
{
    constructor(e)
    {
        this.ac = e;
        this.uat = new CustomPromise_1.CustomPromise;
        this.yUe = !1;
        this.u7C = void 0;
        this.AAM = e =>
        {
            this.yUe || (ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()?.ChangeCharacter(e.Entity?.GetComponent(3)?.Actor), new SettleWaiter(e).Start(); this.FinishWait(!0))
        };
        this.UAM = () =>
        {
            this.yUe || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 72, "自拍切主角:等待换人超时", ["State";
this.ac]), ControllerHolder_1.ControllerHolder.PhotographController.UnmarkSelfPortraitSwitching(); this.FinishWait(!1))
        }
    }
    async StartWait()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.AAM);
        this.RestartTimeout();
        this.uat.Promise
    }
    RestartTimeout()
    {
        this.yUe || (this.u7C && TimerSystem_1.TimerSystem.Remove(this.u7C); this.u7C = TimerSystem_1.TimerSystem.Delay(this.UAM, CommonParamById_1.configCommonParamById.GetIntConfig("WAIT_CHANGE_ROLE_TIMEOUT_MS") ?? 6e4, void 0, "PhotoSelfieTeamHelper.ChangeRoleWaiter"))
    }
    FinishWait(e)
    {
        this.yUe || (this.yUe = !0; this.u7C && TimerSystem_1.TimerSystem.Remove(this.u7C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.AAM); this.uat.SetResult(e))
    }
}
//# sourceMappingURL=PhotoSelfieTeamHelper.js.map
