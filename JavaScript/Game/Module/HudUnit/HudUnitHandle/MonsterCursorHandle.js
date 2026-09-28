"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterCursorHandle = void 0;
const Stats_1 = require("../../../../Core/Common/Stats");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
ObjectSystem_1 = require("../../../../Core/Object/ObjectSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../Camera/CameraController");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
CampUtils_1 = require("../../../NewWorld/Character/Common/Blueprint/Utils/CampUtils");
MonsterCursorUnit_1 = require("../HudUnit/MonsterCursorUnit");
HudUnitHandleBase_1 = require("./HudUnitHandleBase");
class MonsterCursorHandle extends HudUnitHandleBase_1.HudUnitHandleBase
{
    constructor()
    {
        super(...arguments);
        this.Pri = [];
        this.xri = new Map;
        this.wri = new Set;
        this.Bri = new Map;
        this.MonsterCursorMaxCount = 0;
        this.qri = 0;
        this.Gri = void 0;
        this.CurrentEntity = void 0;
        this.dri = void 0;
        this.EnterFightTask = void 0;
        this.HideCursorTask = void 0;
        this.IsPlayerEnterFight = !1;
        this.HasHideCursorTag = !1;
        this.Nri = new Set;
        this.Ori = 0;
        this.kri = 0;
        this.Fri = 0;
        this.Vri = 0;
        this.Hri = 0;
        this.PVs = 0;
        this.gri = void 0;
        this.GUe = (t, s, e) =>
        {
            this.TryAddEntity(s)
        };
        this.OnRemoveEntity = (t, s) =>
        {
            this.TryRemoveEntity(s)
        };
        this.fHe = (t, s) =>
        {
            this.CurrentEntity = t;
            this.dri = this.CurrentEntity.Entity.GetComponent(1);
            var e = this.IsPlayerEnterFight && !this.HasHideCursorTag;
            t = (this.RefreshPlayerEntityTag(t); this.ListenPlayerEntityTag(t); this.IsPlayerEnterFight && !this.HasHideCursorTag);
            e !== t && this.oip()
        };
        this.Yri = (t, s) =>
        {
            s ? this.wri.add(t) : this.wri.delete(t)
        };
        this.OnPlayerEnterFight = (t, s) =>
        {
            this.IsPlayerEnterFight = s;
            this.oip()
        };
        this.nip = (t, s) =>
        {
            this.HasHideCursorTag = s;
            this.oip()
        };
        this.zri = () =>
        {
            this.CurrentEntity?.Valid && (MonsterCursorHandle.Zri.Start(); this.Nri.clear(); this.HudEntitySet.Num() <= this.MonsterCursorMaxCount ? this.eni() : this.tni() || this.ini() || this.oni(), MonsterCursorHandle.Zri.Stop())
        };
        this.wal = []
    }
    OnInitialize()
    {
        this.InitCursorAxis();
        this.MonsterCursorMaxCount = CommonParamById_1.configCommonParamById.GetIntConfig("MonsterCursorMaxCount");
        this.qri = CommonParamById_1.configCommonParamById.GetIntConfig("MonsterCursorRefreshInterval");
        this.Hri = CommonParamById_1.configCommonParamById.GetIntConfig("MonsterCursorMaxDistance");
        this.PVs = Math.pow(this.Hri, 2);
        this.Ori = CommonParamById_1.configCommonParamById.GetIntConfig("MonsterCursorMaxScale");
        this.kri = CommonParamById_1.configCommonParamById.GetIntConfig("MonsterCursorMinScale");
        this.Fri = CommonParamById_1.configCommonParamById.GetIntConfig("MonsterCursorMaxScaleDistance");
        this.Vri = CommonParamById_1.configCommonParamById.GetIntConfig("MonsterCursorMinScaleDistance");
        this.gri = CameraController_1.CameraController.MainModel.FightCamera.GetComponent(5);
        this.NewHudEntitySet();
        this.rni();
        this.InitializeMonsterCursor();
        this.CurrentEntity = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        this.CurrentEntity?.Valid && (this.dri = this.CurrentEntity.Entity.GetComponent(1); this.RefreshPlayerEntityTag(this.CurrentEntity); this.ListenPlayerEntityTag(this.CurrentEntity); this.Kri() || this.$ri())
    }
    OnDestroyed()
    {
        this.CurrentEntity = void 0;
        this.dri = void 0;
        this.wri.clear();
        this.Bri.clear();
        this.RemoveTagTask();
        this.$ri();
        this.sni()
    }
    OnShowHud()
    {
        super.OnShowHud();
        for (const t of this.Pri) t.SetActive(!1)
    }
    OnHideHud()
    {
        super.OnHideHud()
    }
    OnTick(t)
    {
        if (this.IsHudVisible && (this.IsPlayerEnterFight && !this.HasHideCursorTag && ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Valid))
        {
            var s, e;
            i = this.j$e();
            for (const r of this.xri.values()) r.IsValid() && (e = r.GetHudEntityData()).IsValid() && (s = e.GetLocation(); s = this.GetInEllipsePosition(i, s)[0]; e = e.GetDistanceSquaredTo(i); e = MathUtils_1.MathUtils.RangeClamp(e; this.Vri; this.Fri; this.Ori; this.kri), r.Refresh(e / CommonDefine_1.PERCENTAGE_FACTOR, s); r.GetActive() || r.SetActive(!0))
        }
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.fHe)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.fHe)
    }
    TryAddEntity(t)
    {
        this.CanAdd(t.Entity) && (this.Wri(t.Entity); this.Kri(), EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, t, EventDefine_1.EEventName.RemoveEntity; this.OnRemoveEntity))
    }
    TryRemoveEntity(t)
    {
        var s = this.HudEntitySet.GetByEntity(t.Entity);
        s && (this.Qri(s); this.Xri(t.Entity), EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, t, EventDefine_1.EEventName.RemoveEntity; this.OnRemoveEntity); this.HudEntitySet.Num() <= 0) && this.$ri()
    }
    rni()
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
        if (t)
            for (const s of t) s.IsInit && this.TryAddEntity(s)
    }
    InitializeMonsterCursor()
    {
        for (let t = 0; t < this.MonsterCursorMaxCount; t++) this.ani()
    }
    sni()
    {
        this.DestroyAllHudUnit();
        this.Pri.length = 0;
        this.xri.clear()
    }
    ani()
    {
        this.NewHudUnit(MonsterCursorUnit_1.MonsterCursorUnit, "UiItem_MonCursor_Prefab").then(t =>
        {
            t.SetActive(!1);
            this.Pri.push(t)
        }, () =>
        {})
    }
    Wri(t)
    {
        var t = this.HudEntitySet.Add(t);
        s = (t.SetComponent(0); t.SetComponent(1); t.SetComponent(225), t.ListenForTagCountChanged(-1371021686; this.Yri); t.GetMonsterMatchType());
        let e = this.Bri.get(s);
        e || (e = new Set; this.Bri.set(s, e)), e.add(t)
    }
    Xri(t)
    {
        var s;
        e = this.HudEntitySet.GetByEntity(t);
        e && (s = e.GetMonsterMatchTypeNumber(); this.HudEntitySet.Remove(t); this.wri.delete(e); t = this.Bri.get(s)) && t.delete(e)
    }
    RefreshPlayerEntityTag(t)
    {
        t = t.Entity.GetComponent(225);
        this.IsPlayerEnterFight = t.HasTag(1996802261);
        this.HasHideCursorTag = t.HasTag(-92344892)
    }
    ListenPlayerEntityTag(t)
    {
        this.RemoveTagTask();
        t = t.Entity.GetComponent(225);
        this.EnterFightTask = t.ListenForTagAddOrRemove(1996802261; this.OnPlayerEnterFight, MonsterCursorHandle.ListenTagStat);
        this.HideCursorTask = t.ListenForTagAddOrRemove(-92344892; this.nip, MonsterCursorHandle.ListenTagStat)
    }
    RemoveTagTask()
    {
        this.EnterFightTask?.EndTask();
        this.EnterFightTask = void 0;
        this.HideCursorTask?.EndTask();
        this.HideCursorTask = void 0
    }
    oip()
    {
        this.IsPlayerEnterFight && !this.HasHideCursorTag ? this.Kri() : (this.Jri(); this.$ri())
    }
    Kri()
    {
        return !(this.HudEntitySet.Num() <= 0 || !this.IsPlayerEnterFight || this.HasHideCursorTag || (this.hni(), 0))
    }
    hni()
    {
        TimerSystem_1.TimerSystem.Has(this.Gri) || (this.Gri = TimerSystem_1.TimerSystem.Forever(this.zri; this.qri))
    }
    $ri()
    {
        TimerSystem_1.TimerSystem.Has(this.Gri) && (TimerSystem_1.TimerSystem.Remove(this.Gri); this.Gri = void 0)
    }
    eni()
    {
        for (const t of this.HudEntitySet.GetAll())
            if (this.lni(t); this.Nri.size >= this.MonsterCursorMaxCount) break;
        this._ni(this.Nri)
    }
    tni()
    {
        for (const t of this.wri)
            if (this.lni(t); this.Nri.size >= this.MonsterCursorMaxCount) return this._ni(this.Nri), !0;
        return !1
    }
    ini()
    {
        for (let t = 2; 1 <= t; t--)
        {
            var s = this.Bri.get(t);
            if (s && !(s.size <= 0))
                for (const e of s)
                    if (this.lni(e); this.Nri.size >= this.MonsterCursorMaxCount) return this._ni(this.Nri), !0
        }
        return !1
    }
    oni()
    {
        ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(this.PVs, 192; this.wal);
        for (const s of this.wal)
        {
            var t = this.HudEntitySet.GetByEntityId(s.Id);
            if (t && (this.lni(t, !1) && this.Nri.size >= this.MonsterCursorMaxCount)) break
        }
        this._ni(this.Nri)
    }
    lni(t; s = !0)
    {
        return !!t.IsValid() && !(s && t.GetEntity().DistanceWithCamera > this.PVs || !this.cni(t) || this.mni(t.GetLocationProxy()) || (this.Nri.add(t.GetId()), 0))
    }
    cni(t)
    {
        return MonsterCursorHandle.dni.Start(), !t.ContainsTagById(1996802261) || t.ContainsTagById(1963731483) ? (MonsterCursorHandle.dni.Stop(), !1) : (MonsterCursorHandle.dni.Stop(), !0)
    }
    mni(t)
    {
        MonsterCursorHandle.Cni.Start();
        t = this.gri.CheckPositionInScreen(t; this.gri.CameraAdjustController.CheckInScreenMinX; this.gri.CameraAdjustController.CheckInScreenMaxX; this.gri.CameraAdjustController.CheckInScreenMinY; this.gri.CameraAdjustController.CheckInScreenMaxY);
        return MonsterCursorHandle.Cni.Stop(), t
    }
    _ni(t)
    {
        var s, e;
        i = [];
        for (const h of this.xri.values())
        {
            var r = h.GetEntityId();
            t.has(r) || (h.Deactivate(); h.SetActive(!1), i.push(r); this.Pri.push(h))
        }
        for (const o of i) this.xri.delete(o);
        for (const n of t) this.gni(n) || (s = this.fni()) && (e = this.HudEntitySet.GetByEntityId(n); this.pni(e, s))
    }
    pni(t, s)
    {
        var e;
        s && (e = t.GetId(); s.GetEntityId() !== e) && (s.Activate(t); this.xri.set(e, s))
    }
    Qri(t)
    {
        var s;
        t?.IsValid() && (t = t.GetId(); s = this.gni(t)) && s.IsValid() && (s.Deactivate(); s.SetActive(!1); this.xri.delete(t); this.Pri.push(s))
    }
    Jri()
    {
        for (const t of this.xri.values()) t.IsValid() && (t.Deactivate(); t.SetActive(!1); this.Pri.push(t));
        this.xri.clear()
    }
    gni(t)
    {
        return this.xri.get(t)
    }
    fni()
    {
        return this.Pri.pop()
    }
    j$e()
    {
        return this.dri.ActorLocationProxy
    }
    CanAdd(t)
    {
        var s;
        return !!ObjectSystem_1.ObjectSystem.IsValid(t) && !!(t = t.GetComponent(0)) && "Monster" === t.GetBaseInfo()?.Category?.MainType && (s = t.GetEntityCamp(); 2 === CampUtils_1.CampUtils.GetCampRelationship(s, 0)) && void 0 !== (s = t.GetMonsterMatchType()) && 3 !== s
    }
}(exports.MonsterCursorHandle = MonsterCursorHandle).Zri = Stats_1.Stat.Create("[MonsterCursor]RefreshMonsterCursor");
MonsterCursorHandle.Cni = Stats_1.Stat.Create("[MonsterCursor]IsInScreen");
MonsterCursorHandle.dni = Stats_1.Stat.Create("[MonsterCursor]CheckMonsterCursorTagStatObject");
MonsterCursorHandle.GetTargetInfo2StatObject = Stats_1.Stat.Create("[MonsterCursor]GetTargetInfo2StatObject");
MonsterCursorHandle.ListenTagStat = Stats_1.Stat.Create("[MonsterCursor]ListenTag");
//# sourceMappingURL=MonsterCursorHandle.js.map
