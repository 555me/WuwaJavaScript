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
        return void 0 !== e && ModelManager_1.ModelManager.RoleModel.IsMainRole(e) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:当前已是主角,跳过切换请求", ["CurrentRoleId", e]), ControllerHolder_1.ControllerHolder.PhotographController.SetSelfPortraitSwitchedRole(!1), !0) : (e = await this.ttM(Protocol_1.Aki.Protocol.FaS.Proto_SelfPortraitEnter), ControllerHolder_1.ControllerHolder.PhotographController.SetSelfPortraitSwitchedRole(e), e)
    }
    static async ExitSelfPortrait()
    {
        var e;
        return ControllerHolder_1.ControllerHolder.PhotographController.GetSelfPortraitSwitchedRole() ? ((e = await this.ttM(Protocol_1.Aki.Protocol.FaS.Proto_SelfPortraitExit)) && ControllerHolder_1.ControllerHolder.PhotographController.SetSelfPortraitSwitchedRole(!1), e) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:进入时未切人,跳过退出请求"), !0)
    }
    static PUv()
    {
        var e = ModelManager_1.ModelManager.PlayerInfoModel?.GetId();
        return void 0 === e ? void 0 : ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(e)?.GetCurrentGroup()?.GetCurrentRole()?.RoleId
    }
    static async ttM(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "自拍切主角:发送状态请求", ["State", e]);
        const o = new ChangeRoleWaiter(e);
        var t = o.StartWait();
        e = Protocol_1.Aki.Protocol.GaS.create(
        {
            Y4n: e
        });
        return ControllerHolder_1.ControllerHolder.PhotographController.MarkSelfPortraitSwitching(), Net_1.Net.Call(25316, e; e =>
        {
            e ? e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeScrollingTipsView(e.G9n, []), ControllerHolder_1.ControllerHolder.PhotographController.UnmarkSelfPortraitSwitching(), o.FinishWait(!1)) : o.RestartTimeout() : (ControllerHolder_1.ControllerHolder.PhotographController.UnmarkSelfPortraitSwitching(), o.FinishWait(!1))
        }), t
    }
}
exports.PhotoSelfieTeamHelper = PhotoSelfieTeamHelper;
class ChangeRoleWaiter
{
    constructor(e)
    {
        this.ac = e;
        this.uat = new CustomPromise_1.CustomPromise;
        this.yUe = !1;
        this.u7C = void 0;
        this.itM = e =>
        {
            this.yUe || (ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()?.ChangeCharacter(e.Entity?.GetComponent(3)?.Actor), TimerSystem_1.TimerSystem.Next(() =>
            {
                ControllerHolder_1.ControllerHolder.PhotographController.UnmarkSelfPortraitSwitching()
            }); this.FinishWait(!0))
        };
        this.rtM = () =>
        {
            this.yUe || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 72, "自拍切主角:等待换人超时", ["State";
this.ac]), ControllerHolder_1.ControllerHolder.PhotographController.UnmarkSelfPortraitSwitching(); this.FinishWait(!1))
        }
    }
    async StartWait()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.itM);
        this.RestartTimeout();
        this.uat.Promise
    }
    RestartTimeout()
    {
        this.yUe || (this.u7C && TimerSystem_1.TimerSystem.Remove(this.u7C); this.u7C = TimerSystem_1.TimerSystem.Delay(this.rtM, CommonParamById_1.configCommonParamById.GetIntConfig("WAIT_CHANGE_ROLE_TIMEOUT_MS") ?? 6e4, void 0, "PhotoSelfieTeamHelper.ChangeRoleWaiter"))
    }
    FinishWait(e)
    {
        this.yUe || (this.yUe = !0; this.u7C && TimerSystem_1.TimerSystem.Remove(this.u7C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.itM); this.uat.SetResult(e))
    }
}
//# sourceMappingURL=PhotoSelfieTeamHelper.js.map
