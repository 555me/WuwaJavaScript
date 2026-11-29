"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeAbilityTargetSelection = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../../../../Core/Utils/DataTableUtil");
TimeUtil_1 = require("../../../../../../../Common/TimeUtil");
EffectSystem_1 = require("../../../../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../../../../GlobalData");
ActorUtils_1 = require("../../../../../../../Utils/ActorUtils");
CodeAbilityBase_1 = require("../CodeAbilityBase");
TargetSelectionEnemySelector_1 = require("./TargetSelectionEnemySelector");
TargetSelectionGroundSelector_1 = require("./TargetSelectionGroundSelector");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
CONFIG_PATH = "/Game/Aki/Data/Fight/DT_TargetSelectionConfig.DT_TargetSelectionConfig";
PAYLOAD_KEY_CONFIG_ROW_NAME = "ConfigRowName";
GROUND_EFFECT_REASON = "[CodeAbilityTargetSelection]GroundEffect";
BLACKBOARD_KEY_TARGET_ENTITY_ID = "TargetEntityId";
BLACKBOARD_KEY_TARGET_LOCATION = "TargetLocation";
class CodeAbilityTargetSelection extends CodeAbilityBase_1.CodeAbilityBase
{
    constructor(t, i)
    {
        super(t, i);
        this.jqM = "";
        this.Lo = void 0;
        this.$qM = !1;
        this.WqM = !1;
        this.KqM = void 0;
        this.QqM = void 0;
        this.XqM = void 0;
        this.YqM = void 0;
        this.zqM = new UE.VectorDouble(0, 0, 0);
        this.JqM = !1;
        this.ZqM = new UE.VectorDouble(0, 0, 0);
        this.eFM = !1;
        this.tFM = 0;
        this.iFM = !1;
        this.rFM = void 0;
        this.oFM = 0;
        this.nFM = new UE.TransformDouble;
        this.Id_ = [];
        this.sFM = void 0;
        this.aFM = !1;
        this.hFM = ResourceSystem_1.ResourceSystem.InvalidId;
        this.lFM = t =>
        {
            !this.IsEnded && this.aFM && (this.aFM = !1; this.hFM = ResourceSystem_1.ResourceSystem.InvalidId, (t = t ? this._FM(t) : void 0) ? this.uFM(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[CodeAbilityTargetSelection]目标选择配置行不存在或配置表加载失败, 请配置 DT_TargetSelectionConfig", ["ConfigRowName";
this.jqM]); this.End("ConfigLoadFailed")))
        }
    }
    OnInit(t)
    {
        t = t.StringValues.Get(PAYLOAD_KEY_CONFIG_ROW_NAME);
        return t ? (this.jqM = t, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[CodeAbilityTargetSelection] BeginCodeAbility payload 缺少String参数", ["Key", PAYLOAD_KEY_CONFIG_ROW_NAME]), !1)
    }
    OnBegin()
    {
        this.cFM();
        var t = ResourceSystem_1.ResourceSystem.GetLoadedAsset(CONFIG_PATH, UE.DataTable);
        return t ? (t = this._FM(t)) ? (this.uFM(t), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[CodeAbilityTargetSelection]目标选择配置行不存在, 请配置 DT_TargetSelectionConfig", ["ConfigRowName";
this.jqM]), !1) : (this.aFM = !0; this.hFM = ResourceSystem_1.ResourceSystem.LoadAsync(CONFIG_PATH, UE.DataTable; this.lFM), !0)
    }
    _FM(t)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRow(t; this.jqM)
    }
    uFM(t)
    {
        this.Lo = t;
        this.$qM = 1 === t.SelectionMode || 3 === t.SelectionMode;
        this.WqM = 2 === t.SelectionMode || 3 === t.SelectionMode;
        this.$qM && (this.KqM = new TargetSelectionEnemySelector_1.TargetSelectionEnemySelector(this.GetOwnerEntity()));
        this.WqM && (this.QqM = new TargetSelectionGroundSelector_1.TargetSelectionGroundSelector(this.GetOwnerEntity()));
        var i = this.WqM ? t.GroundEffect?.ToAssetPathName() : void 0;
        if (this.rFM = i && 0 < i.length && "None" !== i ? i : void 0; this.$qM)
        {
            var e = t.TargetBuff;
            for (let t = 0; i = e.Num(); t < i;
                ++t) this.Id_.push(Number(e.Get(t)))
        }
    }
    OnTick(t)
    {
        this.aFM || !this.IsEnded && this.Lo && (this.GetOwnerEntity().Valid ? (this.$qM && this.KqM && (this.tFM += t, !this.iFM || this.tFM >= this.Lo.GapTime * TimeUtil_1.TimeUtil.InverseMillisecond ? (this.iFM = !0; this.tFM = 0; this.dFM()) : this.JqM && this.KqM.ValidateSelectedTarget(this.Lo; this.XqM?.deref(); this.YqM; this.zqM) && (this.tFM = 0; this.dFM())); this.WqM && this.QqM && !this.JqM ? (t = this.QqM.SelectGroundLocation(this.Lo; this.ZqM); this.eFM = t) : this.eFM && this.JqM && (this.eFM = !1); this.mFM(); this.gFM()) : this.End("OwnerEntityInvalid"))
    }
    gFM()
    {
        var t;
        i = this.GetOwnerEntity().Id;
        e = ControllerHolder_1.ControllerHolder.BlackboardController;
        this.JqM ? (0 < (t = this.YqM?.Id ?? 0) ? e.SetIntValueByEntity(i, BLACKBOARD_KEY_TARGET_ENTITY_ID, t) : e.RemoveValueByEntity(i, BLACKBOARD_KEY_TARGET_ENTITY_ID); e.SetVectorValueByEntity(i, BLACKBOARD_KEY_TARGET_LOCATION; this.zqM.X; this.zqM.Y; this.zqM.Z)) : this.eFM ? (e.RemoveValueByEntity(i, BLACKBOARD_KEY_TARGET_ENTITY_ID); t = this.GetOwnerEntity().GetComponent(1)?.ScaledHalfHeight ?? 0; e.SetVectorValueByEntity(i, BLACKBOARD_KEY_TARGET_LOCATION; this.ZqM.X; this.ZqM.Y; this.ZqM.Z + t)) : this.cFM()
    }
    cFM()
    {
        var t = this.GetOwnerEntity().Id;
        i = ControllerHolder_1.ControllerHolder.BlackboardController;
        i.RemoveValueByEntity(t, BLACKBOARD_KEY_TARGET_ENTITY_ID), i.RemoveValueByEntity(t, BLACKBOARD_KEY_TARGET_LOCATION)
    }
    OnEnd(t)
    {
        this.aFM && (this.hFM !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.hFM); this.aFM = !1);
        this.hFM = ResourceSystem_1.ResourceSystem.InvalidId;
        this.KqM?.Clear();
        this.KqM = void 0;
        this.QqM?.Clear();
        this.QqM = void 0;
        this.fFM("End");
        this.CFM("End");
        this.XqM = void 0;
        this.YqM = void 0;
        this.JqM = !1;
        this.eFM = !1
    }
    OnDisable(t)
    {
        this.fFM("Disable." + t);
        this.CFM("Disable." + t);
        this.cFM();
        this.XqM = void 0;
        this.YqM = void 0;
        this.JqM = !1;
        this.eFM = !1;
        this.iFM = !1;
        this.tFM = 0
    }
    mFM()
    {
        var t;
        if (this.rFM) return this.eFM && !this.JqM ? 0 === this.oFM ? (this.nFM.SetLocation(this.ZqM), void(this.oFM = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.nFM; this.rFM, GROUND_EFFECT_REASON, void 0, 3))) : void(!0 === (t = EffectSystem_1.EffectSystem.GetSureEffectActor(this.oFM))?.IsValid() ? t.D_K2_SetActorLocation(this.ZqM, !1, void 0, !1) : this.oFM = 0) : void this.fFM("NoGroundResult")
    }
    fFM(t)
    {
        0 !== this.oFM && (EffectSystem_1.EffectSystem.StopEffectById(this.oFM, GROUND_EFFECT_REASON + "." + t, !0); this.oFM = 0)
    }
    pFM(t)
    {
        if (0 !== this.Id_.length && !0 === t?.IsValid())
        {
            var i = (ActorUtils_1.ActorUtils.GetEntityByActor(t, !1)?.Entity)?.GetComponent(193);
            if (i)
            {
                var e = this.GetOwnerEntity().GetComponent(193)?.CreatureDataId ?? 0;
                s = this.vFM();
                for (const h of this.Id_) i.AddBuff(h,
                {
                    InstigatorId: e,
                    Reason: GROUND_EFFECT_REASON + ".锁定目标施加TargetBuff",
                    PreMessageId: s
                });
                this.sFM = new WeakRef(t)
            }
        }
    }
    CFM(t)
    {
        if (0 !== this.Id_.length && this.sFM)
        {
            var i = this.sFM.deref();
            if (!(this.sFM = void 0) === i?.IsValid())
            {
                var e = (ActorUtils_1.ActorUtils.GetEntityByActor(i, !1)?.Entity)?.GetComponent(193);
                if (e)
                {
                    var s = this.vFM();
                    try
                    {
                        for (const h of this.Id_) e.RemoveBuff(h, -1, GROUND_EFFECT_REASON + "." + t, s)
                    }
                    catch (t)
                    {
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[CodeAbilityTargetSelection] 移除TargetBuff异常", ["error", String(t)])
                    }
                }
            }
        }
    }
    vFM()
    {
        if (this.bEndWithSourceSkill) return this.GetSkillComp()?.GetSkill(this.SourceSkillId)?.MNc
    }
    dFM()
    {
        var t, i, e;
        this.Lo && this.KqM && (t = this.XqM?.deref(), (i = this.KqM.SelectBestEnemy(this.Lo)) ? (e = ActorUtils_1.ActorUtils.GetEntityByActor(i, !1); this.XqM = new WeakRef(i); this.YqM = e; this.JqM = !0; this.KqM.ValidateSelectedTarget(this.Lo, i, e; this.zqM) ? (this.CFM("ImmediateInvalid"); this.XqM = void 0; this.YqM = void 0; this.JqM = !1) : t !== i && (this.CFM("SwitchTarget"); this.pFM(i))) : (this.JqM; this.CFM("LostTarget"); this.XqM = void 0; this.YqM = void 0; this.JqM = !1))
    }
}
exports.CodeAbilityTargetSelection = CodeAbilityTargetSelection;
//# sourceMappingURL=CodeAbilityTargetSelection.js.map
