"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MovableFloorController = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../GlobalData");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class MovableFloorController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Efv = new Set
    }
    get _00()
    {
        return this.Entity
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.ResetActorToEntityConfigInitialTransform(); this.RegisterAttachedGridMoveParticipant(), !0)
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.StopMoveSmokeEffect(!0);
        this.Qp0();
        this.UnregisterAttachedGridMoveParticipant()
    }
    async OnExecuteAction()
    {
        await Promise.resolve()
    }
    CreateMoveRequest()
    {
        if (this._00.NeedMove)
        {
            var e = this.GameMode.GetGridControllerById(this.Entity.StandGridId);
            if (e)
            {
                var t = this._00.GetTargetCoordinate();
                if (t) return {
                    Controller: this,
                    RelocationRequest: e.CreateRelocationRequest(t)
                };
                Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板目标坐标不存在", ["entityId";
this.Entity.Id])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板关联GridController不存在", ["entityId";
this.Entity.Id]);
            this._00.CancelPendingMove()
        }
    }
    FinishMoveRequest()
    {
        this._00.FinishMove()
    }
    CancelPendingMove()
    {
        this._00.CancelPendingMove()
    }
    PlayMoveAudio()
    {
        this.PostAudioEventOnEntity(0);
        this.Ifv()
    }
    StopMoveSmokeEffect(e)
    {
        for (const t of [...this.Efv]) this.Tfv(t, "WuWaGo.MovableFloor.MoveSmoke.Stop", e);
        this.Efv.clear()
    }
    Ifv()
    {
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MoveFloorFx.ToAssetPathName();
        if (e && !StringUtils_1.StringUtils.IsBlank(e))
        {
            var t = this.Entity.GetActorAsObject();
            if (t instanceof UE.Actor && t.IsValid())
            {
                const o = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t.D_GetTransform(), e, "WuWaGo.MovableFloor.MoveSmoke", new EffectContext_1.EffectContext(void 0, t), 3);
                EffectSystem_1.EffectSystem.IsValid(o) && (this.Efv.add(o), EffectSystem_1.EffectSystem.GetEffectActor(o).K2_AttachToActor(t, void 0, 2, 2, 1, !1), EffectSystem_1.EffectSystem.AddFinishCallback(o, () =>
                {
                    this.Rfv(o)
                }))
            }
        }
    }
    Tfv(e, t, o)
    {
        this.Efv.delete(e), EffectSystem_1.EffectSystem.IsValid(e) && EffectSystem_1.EffectSystem.StopEffectById(e, t, o)
    }
    Rfv(e)
    {
        this.Efv.delete(e)
    }
    Qp0()
    {
        var e = this._00.GetInitialCoordinate();
        if (e)
        {
            var t = this.GameData;
            o = this.GameMode.GetGridControllerById(this.Entity.StandGridId);
            if (o)
            {
                var i = o.Grid;
                if (!i.Coordinate.Equals(e))
                {
                    var r = o.CreateRelocationRequest(e);
                    o = t.OriginTransform;
                    o && this.Entity.SetActorWorldLocation(WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o, e)), t.RelocateGridKey(i, e);
                    for (const s of r.Participants) s.CommitGridMove?.(r);
                    t.RebuildAllGridLinks()
                }
            }
            this._00.ResetToInitialState()
        }
    }
}
exports.MovableFloorController = MovableFloorController;
//# sourceMappingURL=MovableFloorController.js.map
