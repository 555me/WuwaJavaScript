"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AoiController = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
MonsterBattleConfById_1 = require("../../../Core/Define/ConfigQuery/MonsterBattleConfById");
MonsterSizeIdById_1 = require("../../../Core/Define/ConfigQuery/MonsterSizeIdById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
class AoiController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return Net_1.Net.Register(19141, AoiController.Jgr), Net_1.Net.Register(17978, AoiController.zgr), Net_1.Net.Register(17622, AoiController.Zgr), Net_1.Net.Register(20302, AoiController.e0r), Net_1.Net.Register(17927, AoiController.t0r), Net_1.Net.Register(23572, AoiController.i0r), Net_1.Net.Register(26170, AoiController.o0r), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(19141), Net_1.Net.UnRegister(17978), Net_1.Net.UnRegister(17622), Net_1.Net.UnRegister(20302), Net_1.Net.UnRegister(17927), Net_1.Net.UnRegister(23572), Net_1.Net.UnRegister(26170), !0
    }
    static r0r(e, o, r)
    {
        let t = 0;
        if (0 === r.CallbackCount ? r.IsFinished = !1 : t = r.UserData, t >= e.length) r.IsFinished = !0;
        else
        {
            e = e[t];
            if (r.UserData = ++t, e)
            {
                var l = MathUtils_1.MathUtils.LongToNumber(e.s5n);
                if (ControllerHolder_1.ControllerHolder.CreatureController.CheckDelayRemove(l, e.ZHn, e.v9n), ControllerHolder_1.ControllerHolder.CreatureController.CheckPendingRemove(l, e.ZHn, e.v9n), ModelManager_1.ModelManager.CreatureModel.RemoveCreaturePendingSet.has(l)) ModelManager_1.ModelManager.CreatureModel.RemoveRemoveCreaturePending(l);
                else if (ModelManager_1.ModelManager.CreatureModel.RemovePreCreature(l))
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "[AoiController.AddEntityPb]更新先行创建实体的信息。", ["CreatureDataId", l]);
                    const i = ModelManager_1.ModelManager.CreatureModel.GetEntity(l);
                    void i.Entity.GetComponent(0).SetPbDataByProtocol(e)
                }
                else
                {
                    if (e.ZHn === Protocol_1.Aki.Protocol.rLs.F6n)
                    {
                        var l = ModelManager_1.ModelManager.CreatureModel.GetClientEntityInfo(e.v9n);
                        if (l && l.IsClientEntity && !l.IsServerEntity) return void l.UpdateFlag(8)
                    }
                    const i = ControllerHolder_1.ControllerHolder.CreatureController.CreateEntity(e, "AOI");
                    i?.Valid && (ModelManager_1.ModelManager.GameModeModel.MapDone ? ControllerHolder_1.ControllerHolder.CreatureController.LoadEntityAsync(i) : (e = (l = ModelManager_1.ModelManager.GameModeModel).LoadingPhase, l.PreAwakeEntityDuringLoad && 12 <= e && e <= 13 && ModelManager_1.ModelManager.CreatureModel.IsEntityNeedPreAwake(i) && ControllerHolder_1.ControllerHolder.CreatureController.LoadEntityAsync(i, void 0, !0)))
                }
            }
            else r.IsFinished = !0
        }
    }
    static s0r(e, o, r, t)
    {
        var o = .5 * o;
        l = new UE.VectorDouble(e.iPs + o, e.rPs + o, .5 * (e.nPs + e.oPs));
        o = new UE.VectorDouble(o, o, .5 * (e.nPs - e.oPs));
        e = new UE.Rotator(0, 0, 0);
        t = t ? new UE.LinearColor(1, 0, 0, 1) : new UE.LinearColor(0, 1, 0, 1);
        r = r / CommonDefine_1.MILLIONSECOND_PER_SECOND;
        UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World, l, o, t, e, r, 1)
    }
    static StopDrawDebugVoxel()
    {
        void 0 !== this.a0r && (TimerSystem_1.TimerSystem.Has(this.a0r) && TimerSystem_1.TimerSystem.Remove(this.a0r); this.a0r = void 0), void 0 !== this.h0r && (TimerSystem_1.TimerSystem.Has(this.h0r) && TimerSystem_1.TimerSystem.Remove(this.h0r); this.h0r = void 0)
    }
    static AddMonsterSizeTag(e)
    {
        var o = e.GetComponent(0)?.GetMonsterComponent()?.FightConfigId;
        const r = e.GetComponent(227);
        o && r?.Valid && (e = MonsterBattleConfById_1.configMonsterBattleConfById?.GetConfig(o)) && (o = MonsterSizeIdById_1.configMonsterSizeIdById?.GetConfig(e.MonsterSizeId)) && o.MonsterSizeTag?.forEach(e =>
        {
            r.AddTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e))
        })
    }
}
exports.AoiController = AoiController, (_a = AoiController).Jgr = e =>
{
    for (const r of e.PSs)
    {
        var o = MathUtils_1.MathUtils.LongToNumber(r);
        ControllerHolder_1.ControllerHolder.CreatureController.RemoveEntity(o, "LeaveAoiNotify", Protocol_1.Aki.Protocol.Fks.Proto_RemoveTypeForce)
    }
};
AoiController.zgr = e =>
{
    for (const r of e.ZIs)
    {
        var o = MathUtils_1.MathUtils.LongToNumber(r.F4n);
        ControllerHolder_1.ControllerHolder.CreatureController.RemoveEntity(o, "RemoveEntityAoiNotify", r.h5n)
    }
};
AoiController.Zgr = e =>
{
    ModelManager_1.ModelManager.AoiModel.MinCoordinate.X = e.uDs;
    ModelManager_1.ModelManager.AoiModel.MinCoordinate.Y = e.dDs;
    ModelManager_1.ModelManager.AoiModel.MaxCoordinate.X = e.cDs;
    ModelManager_1.ModelManager.AoiModel.MaxCoordinate.Y = e.mDs
};
AoiController.e0r = (e, o) =>
{
    AoiController.r0r(e.zIs, e.lWn, o)
};
AoiController.t0r = e =>
{
    for (const l of e.ZIs)
    {
        var o = MathUtils_1.MathUtils.LongToNumber(l.F4n);
        r = ModelManager_1.ModelManager.CreatureModel.GetEntity(o);
        if (r?.Valid)
        {
            r = r.Entity.GetComponent(0);
            if (r.IsClientEntity)
            {
                var t = ModelManager_1.ModelManager.CreatureModel.GetClientEntityInfo(r.GetPbDataId());
                if (t)
                {
                    t.RemoveFlag(8), ControllerHolder_1.ControllerHolder.CreatureController.TryRemoveClientEntity(r.GetPbDataId(), "[ClientEntity] EntityRemoveNotify");
                    continue
                }
            }
        }
        ControllerHolder_1.ControllerHolder.CreatureController.RemoveEntity(o, "EntityRemoveNotify", l.h5n)
    }
};
AoiController.h0r = void 0;
AoiController.a0r = void 0;
AoiController.o0r = e =>
{
    var o = TimerSystem_1.TimerSystem.Forever(() =>
    {
        _a.s0r(e.ePs, e.zAs, 2e3, e.tPs)
    }, 2e3);
    o && (void 0 !== _a.a0r && TimerSystem_1.TimerSystem.Has(_a.a0r) && TimerSystem_1.TimerSystem.Remove(_a.a0r); _a.a0r = o)
};
AoiController.i0r = o =>
{
    var e = TimerSystem_1.TimerSystem.Forever(() =>
    {
        for (const e of o.ZAs) _a.s0r(e, o.zAs, 2e3)
    }, 2e3);
    e && (void 0 !== _a.h0r && TimerSystem_1.TimerSystem.Has(_a.h0r) && TimerSystem_1.TimerSystem.Remove(_a.h0r); _a.h0r = e)
};
//# sourceMappingURL=AoiController.js.map
