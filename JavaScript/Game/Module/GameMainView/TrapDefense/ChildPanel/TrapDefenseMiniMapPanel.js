"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMiniMapPanel = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    TowerDefenseEventController_1 = require("../../../TowerDefenseEvent/TowerDefenseEventController"),
    TrapDefenseDefine_1 = require("../../../TrapDefense/TrapDefenseDefine"),
    TrapDefenseCampMarkView_1 = require("./MarkView/TrapDefenseCampMarkView"),
    TrapDefenseMarkPlayerMarkView_1 = require("./MarkView/TrapDefenseMarkPlayerMarkView"),
    TrapDefenseMonsterMarkView_1 = require("./MarkView/TrapDefenseMonsterMarkView"),
    TrapDefensePhantomPointMarkView_1 = require("./MarkView/TrapDefensePhantomPointMarkView"),
    TrapDefenseRoutePointView_1 = require("./MarkView/TrapDefenseRoutePointView"),
    UPDATE_INTERVAL = 50;
class TrapDefenseMiniMapPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.PUi = 0, this.$zu = new Map, this.IRe = void 0, this.Wzu = Vector2D_1.Vector2D
            .Create(), this.Qzu = Vector2D_1.Vector2D.Create(), this.kG = 1, this.wKc = void 0, this.LKc =
            new Map, this.MAi = () => {
                var e;
                0 !== ModelManager_1.ModelManager.TrapDefenseModel.MapData.MapId && (this.RootItem.SetUIActive(!
                        0), this.Kzu(), this.fZu(ModelManager_1.ModelManager.TrapDefenseModel.MapData
                    .MapId), e = TowerDefenseEventController_1.TowerDefenseEventController.ProcessStatus,
                    this.OnTowerDefenseStepUpdate(e))
            }, this.Xzu = async i => {
                if (!this.$zu.has(i)) {
                    var t = ModelManager_1.ModelManager.TrapDefenseModel.MapData.GetDynamicMarkInfoByMarkId(
                        i);
                    if (void 0 !== t) {
                        let e = void 0;
                        switch (t.MarkType) {
                            case 4:
                                e = new TrapDefenseCampMarkView_1.TrapDefenseCampMarkView(i), this.$zu.set(
                                    i, e), await e.CreateThenShowByPathAsync(TrapDefenseDefine_1
                                    .MARK_PREFAB_PATH, this.GetItem(3));
                                break;
                            case 3:
                                e = new TrapDefenseMonsterMarkView_1.TrapDefenseMonsterMarkView(i), this.$zu
                                    .set(i, e), await e.CreateThenShowByPathAsync(TrapDefenseDefine_1
                                        .MARK_PREFAB_PATH, this.GetItem(3));
                                break;
                            case 2:
                                e = new TrapDefensePhantomPointMarkView_1.TrapDefensePhantomPointMarkView(
                                    i), this.$zu.set(i, e), await e.CreateThenShowByPathAsync(
                                        TrapDefenseDefine_1.MARK_PREFAB_PATH, this.GetItem(3));
                                break;
                            case 1:
                                await (e = new TrapDefenseMarkPlayerMarkView_1.TrapDefensePlayerMarkView(i,
                                    this.GetSprite(5)))
                                .CreateThenShowByActorAsync(this.GetItem(4)
                                    .GetOwner()), this.$zu.set(i, e)
                        }
                        0 === this.PUi && e?.GetRootItem()
                            .SetUIItemScale(new UE.Vector(TrapDefenseDefine_1.MINI_MAP_MARK_SCALE,
                                TrapDefenseDefine_1.MINI_MAP_MARK_SCALE, TrapDefenseDefine_1
                                .MINI_MAP_MARK_SCALE))
                    }
                }
                return Promise.resolve()
            }, this.Cl = () => {
                this.Yzu(), this.zzu(), this.AKc()
            }, this.aYe = e => {
                var i = this.$zu.get(e);
                i && (i.Destroy(), this.$zu.delete(e))
            }, this.mZu = e => {
                this.fZu(e)
            }, this.PKc = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.MapData.GetDynamicMarksByMarkType(2)
                    .filter(e => e.IsActivated())
                    .map(e => e.SplineId)
                    .forEach(e => {
                        this.LKc.has(e) || this.LKc.set(e, []), this.LKc.get(e)
                            .push([]);
                        var i = this.LKc.get(e)[this.LKc.get(e)
                                .length - 1],
                            t = ConfigManager_1.ConfigManager.TrapDefenseConfig
                            .GetTrapDefenseRoutePointShootInterval();
                        for (let e = 0; e < ConfigManager_1.ConfigManager.TrapDefenseConfig
                            .GetTrapDefenseRoutePointNum(); e++) {
                            var r = new TrapDefenseRoutePointView_1.TrapDefenseRoutePointView;
                            r.StartTimestamp = TimerSystem_1.GameplayTimerSystem.Now + t * e, r.Index =
                                e, r.CreateThenShowByPathAsync(TrapDefenseDefine_1.ROUTE_POINT_PATH,
                                    this.GetItem(3)), i.push(r)
                        }
                    })
            }, this.XA = () => {
                UiManager_1.UiManager.OpenView("TrapDefenseMapView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UITexture],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [7, this.XA]
        ]
    }
    InitializeTemp() {
        this.PUi = 4 === this.OpenParam ? 0 : 1, this.MAi()
    }
    OnTowerDefenseStepUpdate(t) {
        this.$zu.forEach((e, i) => {
            e.OnTowerDefenseStepUpdate(t)
        }), this.v2d(), 1 === t ? (ModelManager_1.ModelManager.TrapDefenseModel.MapData.InitSplineData(),
            this.DKc()) : this.xKc()
    }
    v2d() {
        var r = ModelManager_1.ModelManager.TrapDefenseModel.MapData.GetDynamicMarksByMarkType(2),
            s = (r.sort((e, i) => e.IsActivated() !== i.IsActivated() ? e.IsActivated() ? 1 : -1 : e.MarkId - i
                .MarkId), r.map(e => e.WorldPosition)),
            a = Vector_1.Vector.Create();
        for (let t = 0; t < r.length; t++) {
            let i = !0;
            for (let e = t + 1; e < r.length; e++)
                if (s[e].Subtraction(s[t], a), a.IsNearlyZero()) {
                    i = !1;
                    break
                } this.$zu.get(r[t].MarkId)
                ?.SetUiActive(i)
        }
    }
    fZu(e) {
        var i, t, e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseMapConfigById(e);
        void 0 === e ? this.RootItem.SetUIActive(!1) : (i = 0 === this.PUi ? e.MiniMapResourcePath : e
            .MapResourcePath, this.kG = 0 === this.PUi ? e.MiniMapScale : e.MapScale, 2 === (t = 0 === this
                .PUi ? e.UiOffset : e.BigMapUiOffset)
            .length ? this.Wzu.Set(t[0], t[1]) : this.Wzu.Reset(), 2 === e.CenterOffset.length && (this.Qzu
                .Set(e.CenterOffset[0], e.CenterOffset[1]), 1 === this.PUi) && this.Qzu.MultiplyEqual(
                TrapDefenseDefine_1.BIG_MAP_CENTER_OFFSET_MULTIPLIER), (this.GetButton(7)
                .GetOwner()
                ?.GetComponentByClass(UE.UIItem.StaticClass()))
            ?.SetAnchorOffset(this.Wzu.ToUeVector2D()), this.SetTextureByPath(i, this.GetTexture(0)), this
            .GetItem(1)
            .SetUIActive(!1), this.SetTextureByPath(e.MiniMapLightResourcePath, this.GetTexture(6)))
    }
    OnStart() {
        this.IRe = TimerSystem_1.GameplayTimerSystem.Forever(this.Cl, UPDATE_INTERVAL)
    }
    OnBeforeDestroy() {
        this.IRe && (TimerSystem_1.GameplayTimerSystem.Remove(this.IRe), this.IRe = void 0), this.xKc(), 0 ===
            this.PUi && (ModelManager_1.ModelManager.TrapDefenseModel.MapData.ClearAllSpline(), ModelManager_1
                .ModelManager.TrapDefenseModel.MapData.ClearMapChanged()), this.$zu.forEach((e, i) => {
                e.Destroy()
            }), this.$zu.clear()
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseActivityDataUpdate, this.MAi),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseMapMarkRemoved, this.aYe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseMapChanged, this.mZu)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseActivityDataUpdate, this.MAi),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseMapMarkRemoved, this.aYe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseMapChanged, this.mZu)
    }
    Reset() {
        this.IRe && (TimerSystem_1.GameplayTimerSystem.Remove(this.IRe), this.IRe = void 0), super.Reset()
    }
    async Kzu() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.MapData.GetAllDynamicMarkInfo();
        const t = [];
        e.forEach((e, i) => {
            t.push(this.Xzu(i))
        }), await Promise.all(t), this.v2d(), this.zzu(!0)
    }
    zzu(t = !1) {
        this.$zu.forEach((e, i) => {
            (e.NeedUpdatePosition || t) && e.IsShow && e.GetMarkData() && e.UpdatePosition(this.kG, this
                .Qzu)
        })
    }
    Yzu() {
        ControllerHolder_1.ControllerHolder.TrapDefenseController.UpdateEnemyPositions(), ModelManager_1
            .ModelManager.TrapDefenseModel.MapData.GetDynamicMarksByMarkType(3)
            .forEach(e => {
                var i = this.$zu.get(e.MarkId);
                i ? i.NeedUpdatePosition && i.IsShow && i.GetMarkData() && i.UpdatePosition(this.kG, this
                    .Qzu) : this.Xzu(e.MarkId)
            })
    }
    DKc() {
        this.wKc || (this.wKc = TimerSystem_1.GameplayTimerSystem.Forever(this.PKc, ConfigManager_1
            .ConfigManager.TrapDefenseConfig.GetTrapDefenseRoutePreviewInterval()))
    }
    AKc() {
        const n = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseRoutePreviewTime();
        this.LKc.forEach((t, e) => {
            const s = ModelManager_1.ModelManager.TrapDefenseModel.MapData.GetSplineComponent(e),
                a = s.GetSplineLength();
            t.forEach((e, i) => {
                const r = [];
                e.forEach((e, i) => {
                    var t = TimerSystem_1.GameplayTimerSystem.Now - e.StartTimestamp;
                    t >= n ? e.Destroy() : (t = a * Math.min(n, t) / n, t = s
                        .D_GetLocationAtDistanceAlongSpline(t, 1), e.UpdatePosition(
                            t, this.kG, this.Qzu), r.push(e))
                }), t[i] = r
            })
        })
    }
    xKc() {
        this.BKc(), this.OKc(), 0 === this.PUi && ModelManager_1.ModelManager.TrapDefenseModel.MapData
            .ClearAllSpline()
    }
    BKc() {
        this.wKc && (TimerSystem_1.GameplayTimerSystem.Remove(this.wKc), this.wKc = void 0)
    }
    OKc() {
        this.LKc.forEach((e, i) => {
            e.forEach((e, i) => {
                e.forEach((e, i) => {
                    e.Destroy()
                })
            })
        }), this.LKc.clear()
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (0 !== e.length) {
            e = e[0];
            if ("DynActivityTowerMap" === e) {
                e = this.GetGuideUiItem("0");
                if (void 0 !== e) {
                    var i = this.GetButton(7)
                        ?.GetRootComponent();
                    if (void 0 !== i) return [i, e]
                }
            }
        }
    }
}
exports.TrapDefenseMiniMapPanel = TrapDefenseMiniMapPanel;
//# sourceMappingURL=TrapDefenseMiniMapPanel.js.map
