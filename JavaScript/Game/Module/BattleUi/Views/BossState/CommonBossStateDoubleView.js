"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonBossStateDoubleView = exports.CommonBossStateViewForDouble = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ModelManager_1 = require("../../../../Manager/ModelManager");
BossStateViewBase_1 = require("./BossStateViewBase");
CommonBossStateView_1 = require("./CommonBossStateView");
var EAttributeId = Protocol_1.Aki.Protocol.Vks;
const LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
SceneTeamEvent_1 = require("../../../SceneTeam/SceneTeamEvent");
BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer");
VisibleAnimMachine_1 = require("../State/VisibleAnimMachine");
SHOW_LOCKED_ANIM_TIME = 167;
CLOSE_LOCKED_ANIM_TIME = 167;
class CommonBossStateViewForDouble extends CommonBossStateView_1.CommonBossStateView
{
    async InitializeAsync()
    {
        await super.InitializeAsync();
        this.WeaknessItem && (this.WeaknessItem.SkipDestroyActor = !0; this.WeaknessItem.DisableRecycleItem())
    }
}
exports.CommonBossStateViewForDouble = CommonBossStateViewForDouble;
class CommonBossStateDoubleView extends BossStateViewBase_1.BossStateViewBase
{
    constructor()
    {
        super(...arguments);
        this.QMf = void 0;
        this.KMf = void 0;
        this.TBf = void 0;
        this.bBf = void 0;
        this.B8f = void 0;
        this.k8f = void 0;
        this.q8f = void 0;
        this.O8f = void 0;
        this.G8f = void 0;
        this.XMf = !0;
        this.YMf = !0;
        this.O3y = 0;
        this.zMf = !1;
        this.Ecu = (t, e, i) =>
        {
            e && (this.F3y(e) ? this.N3y() : this.V3y(e) && this.H3y())
        };
        this.OcS = () =>
        {
            this.O8f?.SetVisible(!1, CLOSE_LOCKED_ANIM_TIME)
        };
        this.qcS = () =>
        {
            this.G8f?.SetVisible(!1, CLOSE_LOCKED_ANIM_TIME)
        };
        this.OnCharSetShowTarget = (t, e, i) =>
        {
            var s = t === this.QMf?.GetEntityId();
            t = t === this.KMf?.GetEntityId() && !s;
            this.O8f?.SetVisible(s, s ? SHOW_LOCKED_ANIM_TIME : CLOSE_LOCKED_ANIM_TIME);
            this.G8f?.SetVisible(t, t ? SHOW_LOCKED_ANIM_TIME : CLOSE_LOCKED_ANIM_TIME)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    async InitializeAsync(t)
    {
        let e = this.GetItem(0);
        var i = e.GetOwner();
        i && (this.QMf = new CommonBossStateViewForDouble; this.QMf.SkipDestroyActor = !0, await this.QMf.NewByRootActorAsync(i); this.QMf?.Initialize(i)), (i = (e = this.GetItem(1)).GetOwner()) && (this.KMf = new CommonBossStateViewForDouble; this.KMf.SkipDestroyActor = !0, await this.KMf.NewByRootActorAsync(i); this.KMf?.Initialize(i));
        this.B8f = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer;
        this.B8f.InitTweenAnim(4; this.GetItem(4), !0);
        this.B8f.InitTweenAnim(5; this.GetItem(5), !0);
        this.TBf = this.GetItem(2);
        this.bBf = this.GetItem(3);
        this.TBf.SetVisibility(!1);
        this.bBf.SetVisibility(!1);
        this.k8f = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.q8f = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.O8f = new VisibleAnimMachine_1.VisibleAnimMachine;
        this.O8f.InitCallback(t =>
        {
            this.B8f.Active(4, t);
            this.TBf?.SetUIActive(t)
        }; t =>
        {
            this.k8f.PlaySequencePurely(t ? "SleL" : "UnSleL")
        }; t =>
        {});
        this.G8f = new VisibleAnimMachine_1.VisibleAnimMachine;
        this.G8f.InitCallback(t =>
        {
            this.B8f.Active(5, t);
            this.bBf?.SetUIActive(t)
        }; t =>
        {
            this.q8f.PlaySequencePurely(t ? "SleR" : "UnSleR")
        }; t =>
        {});
        this.O8f.InitVisible(!1);
        this.G8f.InitVisible(!1);
        this.TBf?.SetUIActive(!1);
        this.bBf?.SetUIActive(!1)
    }
    JMf()
    {
        var t = this.j3y();
        return void 0 !== t ? t : this.$3y()
    }
    j3y()
    {
        var t, e;
        if (!(this.O3y <= 0)) return t = this.GetEntity();
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.O3y)?.Entity, t && e || this.zMf || EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.Ecu) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.Ecu);
        this.YMf ? [t, e] : [e, t]
    }
    $3y()
    {
        let t = void 0;
        e = void 0;
        var i = this.GetEntity();
        s = i?.GetComponent(0);
        n = s?.GetSummonerId() ?? 0;
        if (0 < n) this.XMf = !1;
        t = ModelManager_1.ModelManager.CreatureModel.GetEntity(n)?.Entity;
        e = i;
        else
        {
            this.XMf = !0;
            t = i;
            n = s?.CustomServerEntityIds;
            if (n && 0 < n.length)
                for (const o of n)
                {
                    var h = 0 < o ? ModelManager_1.ModelManager.CreatureModel.GetEntity(o) : void 0;
                    if (h?.Entity)
                    {
                        e = h?.Entity;
                        break
                    }
                }
        }
        return t && e || (this.zMf || EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.Ecu) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.Ecu), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 98, "Boss双血条 不足两怪物", ["id", i?.Id]));
        this.XMf && this.YMf || !this.XMf && !this.YMf ? [t, e] : [e, t]
    }
    N3y()
    {
        var [t, e] = this.JMf();
        t && e && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Ecu);
        this.YMf && e ? (this.KMf?.Activate(e), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.qcS); this.Dst()) : !this.YMf && t && (this.QMf?.Activate(t), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.OcS); this.Dst())
    }
    H3y()
    {
        var [t, e] = this.JMf();
        i = (t && e && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Ecu); this.XMf && this.YMf || !this.XMf && !this.YMf);
        i && e ? (this.KMf?.Activate(e), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.qcS); this.Dst()) : !i && t && (this.QMf?.Activate(t), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.OcS); this.Dst())
    }
    F3y(t)
    {
        return !(this.O3y <= 0) && t.PbDataId === this.O3y
    }
    V3y(t)
    {
        var e = this.GetEntity()?.GetComponent(0);
        return !!e && (t.CreatureDataId === e.GetSummonerId() || e.CustomServerEntityIds.includes(t.CreatureDataId))
    }
    UpdateStyle(t)
    {
        t ? (this.YMf = 0 === t.Slot; this.O3y = t.BindMonsterEntityId ?? 0) : (this.YMf = !0; this.O3y = 0)
    }
    OnActivate()
    {
        var t, e;
        this.CheckEntityValid() && (super.OnActivate(), EventSystem_1.EventSystem.HasWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget; this.OnCharSetShowTarget) || (EventSystem_1.EventSystem.AddWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget; this.OnCharSetShowTarget), EventSystem_1.EventSystem.AddWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharEndShowTarget; this.OnCharSetShowTarget)), [t, e] = this.JMf(), t && (this.QMf?.Activate(t), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.OcS)), e && (this.KMf?.Activate(e), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.qcS)); this.Dst())
    }
    OnDeactivate()
    {
        this.zMf = !0, super.OnDeactivate(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.Ecu) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Ecu);
        var [t, e] = this.JMf();
        t && (this.QMf?.Deactivate(t), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.OcS)), e && (this.KMf?.Deactivate(e), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.qcS));
        this.Destroy();
        this.zMf = !1
    }
    Reset()
    {}
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.Ecu) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Ecu), EventSystem_1.EventSystem.RemoveWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget; this.OnCharSetShowTarget), EventSystem_1.EventSystem.RemoveWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharEndShowTarget; this.OnCharSetShowTarget);
        this.B8f?.Clear(!0);
        this.B8f = void 0;
        this.k8f.Clear();
        this.k8f = void 0;
        this.q8f.Clear();
        this.q8f = void 0;
        this.O8f.Reset();
        this.O8f = void 0;
        this.G8f.Reset();
        this.G8f = void 0;
        this.QMf?.Reset();
        this.KMf?.Reset();
        this.QMf = void 0;
        this.KMf = void 0
    }
    DestroyOverride()
    {
        return !1
    }
    Dst()
    {
        let t = "";
        1 !== this.GetMonsterConfig()?.BossStateInfoShowType && (e = this.GetMonsterConfig()?.TidLevelText; t = e ? PublicUtil_1.PublicUtil.GetConfigTextByKey(e) : this.GetCurrentAttributeValueById(EAttributeId.Proto_Lv).toString());
        var e = t =>
        {
            return t && t.GetEntity() && (t = (t.GetEntity().GetComponent(0).GetMonsterComponent()?.BossViewConfig)?.BossStateViewStyle?.MainStateTextTarget?.TidTargetName) ? PublicUtil_1.PublicUtil.GetConfigTextByKey(t) : ""
        };
        i = t =>
        {
            return t && t.GetEntity() ? (t = t.GetEntity().GetComponent(0), PublicUtil_1.PublicUtil.GetConfigTextByKey(t.GetEntityTidName()) + ((t = t.GetMonsterComponent()?.BossViewConfig?.TidBossSubTitle) ? PublicUtil_1.PublicUtil.GetConfigTextByKey(t) : "")) : ""
        };
        let s = e(this.QMf);
        n = e(this.KMf);
        s || n || (s = i(this.QMf); n = i(this.KMf));
        this.KMf?.SetNameAndLevel(s, n, t)
    }
    Tick(t)
    {
        this.QMf?.Tick(t);
        this.KMf?.Tick(t), super.Tick(t)
    }
    ChangeBuff(t, e, i; s = 0)
    {
        s === this.QMf?.GetEntityId() ? this.QMf.ChangeBuff(t, e, i) : s === this.KMf?.GetEntityId() && this.KMf.ChangeBuff(t, e, i)
    }
    HideBossName(t)
    {
        this.QMf?.HideBossName(t);
        this.KMf?.HideBossName(t)
    }
    GetResourceId()
    {
        return "UiItem_BossStateDouble_Prefab"
    }
}
exports.CommonBossStateDoubleView = CommonBossStateDoubleView;
//# sourceMappingURL=CommonBossStateDoubleView.js.map
