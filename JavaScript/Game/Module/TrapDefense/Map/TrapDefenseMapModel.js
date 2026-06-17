"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMapModel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    KscEnv_1 = require("../../../KuroSimpleCombat/KscEnv"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    TrapDefenseDefine_1 = require("../TrapDefenseDefine"),
    TrapDefenseCampMarkItem_1 = require("./Mark/TrapDefenseCampMarkItem"),
    TrapDefenseMonsterMarkItem_1 = require("./Mark/TrapDefenseMonsterMarkItem"),
    TrapDefensePhantomPointMarkItem_1 = require("./Mark/TrapDefensePhantomPointMarkItem"),
    TrapDefensePlayerMarkItem_1 = require("./Mark/TrapDefensePlayerMarkItem"),
    towerMapMarkConstructors = {
        [1]: TrapDefensePlayerMarkItem_1.TrapDefensePlayerMarkItem,
        2: TrapDefensePhantomPointMarkItem_1.TrapDefensePhantomPointMarkItem,
        3: TrapDefenseMonsterMarkItem_1.TrapDefenseMonsterMarkItem,
        4: TrapDefenseCampMarkItem_1.TrapDefenseCampMarkItem
    };
class TrapDefenseMapModel {
    constructor() {
        this.Z3_ = 0, this.ksm = !1, this.EDi = new Map, this.iJu = new Map, this.PhantomRoutes = new Map, this
            .SplineComMap = new Map, this.bKc = new Map, this.RKc = 0
    }
    get MapId() {
        return this.Z3_
    }
    set MapId(e) {
        this.Z3_ = e
    }
    get CampPosition() {
        var e;
        return 0 === this.PhantomRoutes.size || 0 === (e = Array.from(this.PhantomRoutes.values())[0])
            .length ? Vector_1.Vector.Create(0, 0, 0) : e[e.length - 1]
    }
    static Create() {
        return new TrapDefenseMapModel
    }
    GetDynamicMarkInfoByMarkId(e) {
        return this.EDi.get(e)
    }
    GetDynamicMarksByMarkType(e) {
        return this.iJu.get(e) ?? []
    }
    GetAllDynamicMarkInfo() {
        return this.EDi
    }
    SetDynamicMarkInfoByMarkId(e) {
        this.EDi.set(e.MarkId, e), this.iJu.has(e.MarkType) || this.iJu.set(e.MarkType, []), this.iJu.get(e
                .MarkType)
            ?.push(e)
    }
    RemoveDynamicMarkInfoByMarkId(e) {
        var r, t = this.EDi.get(e);
        t && (this.EDi.delete(e), (r = this.iJu.get(t.MarkType)) && -1 !== (t = r.indexOf(t)) && r.splice(t, 1),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseMapMarkRemoved, e))
    }
    ClearDynamicMarks() {
        this.EDi.clear(), this.iJu.clear()
    }
    AddMark(e) {
        var r = towerMapMarkConstructors[e.MarkType];
        this.EDi.has(e.MarkId) || (r = new r(e.MarkId, e.ExtraParam), this.EDi.set(e.MarkId, r), this.iJu.has(e
                .MarkType) || this.iJu.set(e.MarkType, []), this.iJu.get(e.MarkType)
            ?.push(r))
    }
    CreateMarks() {
        [{
                MarkId: TrapDefenseDefine_1.PLAYER_MARK_ID,
                MarkType: 1
            }, {
                MarkId: TrapDefenseDefine_1.CAMP_MARK_ID,
                MarkType: 4
            }, ...Array.from(this.PhantomRoutes.entries())
            .map(([e, r]) => ({
                MarkId: e + TrapDefenseDefine_1.PHANTOM_POINT_MARK_ID,
                MarkType: 2,
                ExtraParam: [e, r]
            }))
        ].forEach(e => {
            this.AddMark(e)
        })
    }
    InitMapData() {
        var e, r = ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData();
        if (void 0 !== r) {
            if (r.Config.WorldKillZ && (KscEnv_1.KscEnv.KscWorld ? KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(1, r
                    .Config.WorldKillZ) : KscEnv_1.KscEnv.CacheWorldKillZ(r.Config.WorldKillZ)), r.Config
                .ObstacleSegments) {
                var t = UE.NewArray(UE.KSC_Segment);
                for (const a of r.Config.ObstacleSegments) a.ArrayInt && 4 === a.ArrayInt.length ? t.Add(new UE
                    .KSC_Segment(new UE.Vector(a.ArrayInt[0], a.ArrayInt[1], 0), new UE.Vector(a.ArrayInt[2], a
                        .ArrayInt[3], 0))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("TowerDefense", 38,
                    "[塔防地图] 初始化障碍物配置错误", ["Name", r.Config.Name]);
                KscEnv_1.KscEnv.KscWorld ? KscEnv_1.KscEnv.KscWorld?.SetObstacleSegments(t) : KscEnv_1.KscEnv
                    .CacheObstacleSegments(t)
            }
            this.InitSplineData(), this.ksm || (e = ModelManager_1.ModelManager.TrapDefenseModel
                .GetCurrentBatchData(), this.MapId = e.MapId), this.ClearDynamicMarks(), this.CreateMarks()
        }
    }
    ChangeMap(e) {
        this.MapId = e, this.ksm = !0
    }
    InitSplineData() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData()
            ?.Config.SplineList ?? [];
        this.PhantomRoutes.clear(), this.ClearAllSpline(), e.forEach(e => {
            var r = this.GetSplineComponent(e),
                t = [],
                a = r.GetSplineLength(),
                s = r.D_GetLocationAtDistanceAlongSpline(0, 1),
                r = r.D_GetLocationAtDistanceAlongSpline(a, 1);
            t.push(Vector_1.Vector.Create(s.X, s.Y, s.Z)), t.push(Vector_1.Vector.Create(r.X, r.Y, r.Z)),
                this.PhantomRoutes.set(e, t)
        })
    }
    UpdateEnemyPositions(r) {
        var t, a = this.GetDynamicMarksByMarkType(3);
        for (let e = 0; e < r.length; e++) e < a.length ? (t = r[e].Location, a[e].SetWorldPosition(t.X, t.Y, t.Z),
            a[e].EnemyType = r[e].EnemyType) : this.AddMark({
            MarkId: this.EDi.size + TrapDefenseDefine_1.PHANTOM_MARK_ID,
            MarkType: 3,
            ExtraParam: r[e].EnemyType
        });
        a.slice(r.length)
            .forEach(e => {
                this.RemoveDynamicMarkInfoByMarkId(e.MarkId)
            })
    }
    GetSplineComponent(e) {
        return this.SplineComMap.has(e) || this.UKc(e), this.SplineComMap.get(e)
    }
    GetAllSplineComponent() {
        return this.SplineComMap
    }
    UKc(e) {
        var r;
        this.SplineComMap.has(e) || (r = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(e,
            this.RKc, 3), this.SplineComMap.set(e, r), this.bKc.set(e, this.RKc), this.RKc++)
    }
    ClearAllSpline() {
        this.SplineComMap.forEach((e, r) => {
            ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(r, this.bKc.get(r) ?? 0, 3)
        }), this.SplineComMap.clear(), this.bKc.clear(), this.RKc = 0
    }
    ClearMapChanged() {
        this.ksm = !1
    }
}
exports.TrapDefenseMapModel = TrapDefenseMapModel;
//# sourceMappingURL=TrapDefenseMapModel.js.map
