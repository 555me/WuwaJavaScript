"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaController = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Queue_1 = require("../../../../../../Core/Container/Queue");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase");
Net_1 = require("../../../../../../Core/Net/Net");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../../GlobalData");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CooperationController_1 = require("../../../../../Module/Battle/Cooperation/CooperationController");
FollowUtils_1 = require("../../../../Character/Common/Component/Abilities/Follow/FollowUtils");
CharacterUtils_1 = require("../../../CharacterUtils");
enableMechaTagId = -403692264;
disableMechaTagId = -729962477;
class MechaController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.M9S = new Queue_1.Queue, Net_1.Net.Register(22800, MechaController.E9S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet; this.I9S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.I9S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlayerEntityStarted; this.QGf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlayerEntityEnded; this.KGf), !0
    }
    static OnTick(e)
    {}
    static OnClear()
    {
        return this.M9S?.Clear();
        this.M9S = void 0, Net_1.Net.UnRegister(22800), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet; this.I9S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.I9S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayerEntityStarted; this.QGf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayerEntityEnded; this.KGf), !0
    }
    static Bpo()
    {
        return ModelManager_1.ModelManager.BattleTeamModel.IsInInstanceDungeon ? Protocol_1.Aki.Protocol.f6s.Proto_FbInstance : ModelManager_1.ModelManager.GameModeModel.IsMulti ? Protocol_1.Aki.Protocol.f6s.Proto_MultiWorld : Protocol_1.Aki.Protocol.f6s.Proto_SignleWorld
    }
    static CheckMechaAllowed(e = !0)
    {
        var o;
        return !!ModelManager_1.ModelManager.FunctionModel?.IsOpen(10162) && !(ModelManager_1.ModelManager.FunctionModel?.IsLimit(10162) || (o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), !(o = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(o)?.CheckGetComponent(224))?.HasTag(enableMechaTagId)) || e && o?.HasTag(disableMechaTagId))
    }
    static async T9S(e)
    {
        var o;
        e && !MechaController.CheckMechaAllowed(!1) || (this.R9S ? this.M9S.Push(e) : (this.R9S = !0, (o = new Protocol_1.Aki.Protocol.dUS).oGf = e; e = await Net_1.Net.CallAsync(17558, o); this.R9S = !1, void 0 === this.M9S || this.M9S.Empty || (o = this.M9S.Pop(); this.T9S(o)), e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && !ModelManager_1.ModelManager.FunctionModel.GetFunctionInstance(10162)?.GetIsOpen() && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Mecha", 116, "MechaCreateRequest failed, mecha function is not set or open", ["errorCode", e.Q4n])))
    }
    static L9S()
    {
        var e;
        o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem;
        if (o) return o.IsMecha() ? (e = (o.EntityHandle?.Entity?.GetComponent(402))?.GetDriver()) ? void CooperationController_1.CooperationController.TryCooperate(e,
        {
            Source: 0
        }) : void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Mecha", 116, "TryLeaveMecha 未找到驾驶员信息", ["mecha CreatureId";
o.GetCreatureDataId()])) : (e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), void(void 0 !== (o = FollowUtils_1.FollowUtils.GetPlayerFollowMecha(e)) && 3 === o.Entity?.GetComponent(106)?.GetTeamState() && CooperationController_1.CooperationController.TryGoDownOnly(o.CreatureDataId,
        {
            Source: 0
        })))
    }
    static RequestChangeMechDriver(e)
    {
        var o, r;
        t = MechaController.Bpo();
        a = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(a) && (o = ModelManager_1.ModelManager.CreatureModel.GetEntity(e), (a = FollowUtils_1.FollowUtils.GetPlayerFollowMecha(a))?.Entity ? (r = a.Entity.GetComponent(402)?.GetDriver() ?? 0) !== e && (CharacterUtils_1.CharacterUtils.SetMechaDriver(e), r && (ModelManager_1.ModelManager.CreatureModel.GetEntity(r)?.Entity?.GetComponent(106))?.CommitChangeRoleCoolDown(ModelManager_1.ModelManager.SceneTeamModel.GetChangeRoleCooldown()), t !== Protocol_1.Aki.Protocol.f6s.Proto_SignleWorld || GlobalData_1.GlobalData.Networking()) && ((e = new Protocol_1.Aki.Protocol.fUS).Q6n = o?.PbDataId ?? 0; e.F4n = a.CreatureDataId, Net_1.Net.Call(21744, e; e =>
        {
            e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Mecha", 116, "机甲切换驾驶员响应"), e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Mecha", 116, "机甲切换驾驶员返回失败 回退驾驶员信息"), CharacterUtils_1.CharacterUtils.RestoreMechaDriver())) : Log_1.Log.CheckError() && Log_1.Log.Error("Mecha", 116, "机甲切换驾驶员响应为空，前后端当前角色可能不一致")
        })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Mecha", 116, "请求切换机甲驾驶员  未找到玩家机甲"))
    }
}
exports.MechaController = MechaController, (_a = MechaController).M9S = void 0;
MechaController.R9S = !1;
MechaController.I9S = (e, o) =>
{
    10162 === e && (o || MechaController.L9S(), _a.T9S(o))
};
MechaController.w9S = (e, o) =>
{
    e === enableMechaTagId && _a.T9S(o)
};
MechaController.QGf = (e, o) =>
{
    ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === e && o.CheckGetComponent(224)?.AddTagAddOrRemoveListener(enableMechaTagId, _a.w9S)
};
MechaController.KGf = (e, o) =>
{
    ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === e && o.CheckGetComponent(224)?.RemoveTagAddOrRemoveListener(enableMechaTagId, _a.w9S)
};
MechaController.E9S = e =>
{
    var o, r, t;
    void 0 !== e && (o = MathUtils_1.MathUtils.LongToNumber(e.F4n); r = ModelManager_1.ModelManager.CreatureModel?.GetEntity(o)) && r.Valid && (e = e.Q6n; r = r.Entity.GetComponent(0).GetPlayerId(); 0 === e ? CharacterUtils_1.CharacterUtils.ClearMechaDriver(!1, r) : (t = (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamPlayerData(r))?.GetCurrentGroup()?.GetRoleByConfigId(e)) ? CharacterUtils_1.CharacterUtils.SetMechaDriver(t.CreatureDataId, r) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Mecha", 116, "机甲切换驾驶员通知： 驾驶员 Role 不存在: ", ["mecha creatureDataId:", o], ["driver roleId", e]))
};
//# sourceMappingURL=MechaController.js.map
