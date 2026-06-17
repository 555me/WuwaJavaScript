"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrackedMarksView = void 0;
const UE = require("ue"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    MarkItemUtil_1 = require("../../Map/Marks/MarkItemUtil"),
    MapLogger_1 = require("../../Map/Misc/MapLogger"),
    TowerDefenceController_1 = require("../../TowerDefence/TowerDefenceController"),
    BattleChildView_1 = require("./BattleChildView/BattleChildView"),
    TrackedMark_1 = require("./TrackedMark"),
    TrackedMarkForTower_1 = require("./TrackedMarkForTower");
class TrackedMarksView extends BattleChildView_1.BattleChildView {
        constructor() {
            super(...arguments), this.wmt = new Map, this.rgt = !1, this.ngt = n => {
                if (MarkItemUtil_1.MarkItemUtil.CanShowTrackMark(n)) {
                    if (!(n.TrackTarget instanceof UE.Actor) || n.TrackTarget.IsValid()) {
                        let i = this.wmt.get(n.TrackSource);
                        if (i || (i = new Map, this.wmt.set(n.TrackSource, i)), !i.has(n.Id)) {
                            let e = void 0,
                                t = (e = new(TowerDefenceController_1.TowerDefenseController.CheckIsTowerEntity(
                                            n) ? TrackedMarkForTower_1.TrackedMarkForTower : TrackedMark_1
                                        .TrackedMark)(n), i.set(n.Id, e), e.Initialize(this.RootItem),
                                    ModelManager_1.ModelManager.BattleUiModel.TrackDatas.get(n.TrackSource));
                            t || (t = new Map, ModelManager_1.ModelManager.BattleUiModel.TrackDatas.set(n
                                .TrackSource, t)), t.set(n.Id, n)
                        }
                        this.rgt = !0
                    }
                } else MapLogger_1.MapLogger.Debug(63, "标记系统-追踪->TackedMarksView.TrackMark,追踪标记不满足显示条件", [
                    "trackData", n
                ])
            }, this.sgt = e => {
                var t, i = this.wmt.get(e.TrackSource);
                i && ((t = i.get(e.Id)) && (t.Destroy(), i.delete(e.Id), t = ModelManager_1.ModelManager
                    .BattleUiModel.TrackDatas.get(e.TrackSource)) && t.delete(e.Id), this.rgt = !0)
            }, this.agt = (e, t, i) => {
                var e = this.wmt.get(e);
                e && (e = e.get(t)) && e.UpdateTrackTarget(i)
            }, this.hgt = (e, t, i) => {
                var e = this.wmt.get(e);
                e && (e = e.get(t)) && e.SetVisibleByOccupied(i)
            }, this.Yq1 = (e, t, i) => {
                var e = this.wmt.get(e);
                e && (e = e.get(t)) && e.SetVisibleByInteractionSpotOccupied(i)
            }, this.wvC = () => {
                for (const e of this.wmt.values())
                    for (const t of e.values()) t.UpdateDownStateSprite()
            }, this.PvC = e => {
                for (const t of this.wmt.values()) t.get(e)
                    ?.UpdateUpStateSprite()
            }, this.AvC = () => {
                for (const e of this.wmt.values())
                    for (const t of e.values()) t.UpdateUpStateSprite()
            }, this.KXp = () => {
                for (const e of this.wmt.values())
                    for (const t of e.values()) t.UpdateUpStateSprite()
            }
        }
        Initialize(e) {
            if (super.Initialize(e), this.yWe(), ModelManager_1.ModelManager.BattleUiModel.TrackDatas)
                for (var [, t] of ModelManager_1.ModelManager.BattleUiModel.TrackDatas)
                    for (var [, i] of t) this.ngt(i)
        }
        Reset() {
            super.Reset(), this.Nmt();
            for (const e of this.wmt.values())
                for (const t of e.values()) t.Destroy();
            this.wmt.clear()
        }
        OnShowBattleChildViewPanel() {
            for (const e of this.wmt.values())
                for (const t of e.values()) t.OnUiShow()
        }
        Update(e) {
            TrackedMarksView.Ult.Start(), ModelManager_1.ModelManager.TrackModel.ClearGroupMinDistance();
            for (const n of this.wmt.values())
                for (const s of n.values()) s.UpdateTrackDistance();
            TrackedMarksView.Ult.Stop();
            for (var [t, i] of this.wmt)
                for (const r of i.values()) this.rgt && (this.IsTrackTargetRepeat(r, t) ? r.ShouldShowTrackMark = !
                    1 : r.ShouldShowTrackMark = !0), r.Update(e);
            this.rgt = !1
        }
        IsTrackTargetRepeat(e, t) {
            for (var [i, n] of this.wmt)
                for (const s of n.values())
                    if (e.TrackTarget === s.TrackTarget && t < i) return !0;
            return !1
        }
        OnHideBattleChildViewPanel() {
            for (const e of this.wmt.values())
                for (const t of e.values()) t.OnUiHide()
        }
        yWe() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrackMark, this.ngt), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.UnTrackMark, this.sgt), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.UpdateTrackTarget, this.agt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .SetTrackMarkOccupied, this.hgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .SetInteractSpotOccupied, this.Yq1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .WorldMapSubMapChanged, this.wvC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnMarkItemShowStateChange, this.PvC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnMarkItemUpdateMarkHideInfo, this.AvC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .LevelPlayStateDetailUpdate, this.KXp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnLevelPlayStateChange, this.KXp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .LevelPlayRewardDetailUpdate, this.KXp)
        }
        Nmt() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrackMark, this.ngt), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.UnTrackMark, this.sgt), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.UpdateTrackTarget, this.agt), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.SetTrackMarkOccupied, this.hgt), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.SetInteractSpotOccupied, this.Yq1), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.WorldMapSubMapChanged, this.wvC), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OnMarkItemShowStateChange, this.PvC), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OnMarkItemUpdateMarkHideInfo, this.AvC), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.LevelPlayStateDetailUpdate, this.KXp), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.OnLevelPlayStateChange, this.KXp), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.LevelPlayRewardDetailUpdate, this.KXp)
        }
        DestroyOverride() {
            return !0
        }
    }(exports.TrackedMarksView = TrackedMarksView)
    .Ult = Stats_1.Stat.Create("[BattleView]UpdateTrackDistance");
//# sourceMappingURL=TrackedMarksView.js.map
