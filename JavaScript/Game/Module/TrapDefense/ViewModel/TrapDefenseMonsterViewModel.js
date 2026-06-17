"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMonsterViewModel = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    TrapDefenseMonsterData_1 = require("../Data/TrapDefenseMonsterData"),
    TrapDefenseMonsterTypeData_1 = require("../Data/TrapDefenseMonsterTypeData"),
    TrapDefenseMonsterWaveData_1 = require("../Data/TrapDefenseMonsterWaveData");
class TrapDefenseMonsterViewModel {
    constructor() {
        this.Model = void 0, this.JumpTabType = void 0, this.Hjc = [], this.MonsterTypeDataMap = new Map, this.$jc =
            new Map, this.Wjc = new Map, this.Qjc = void 0, this.kGr = new Map, this.LevelData = void 0, this
            .IsInstance = !1, this.WaveSelectMonsterData = void 0, this.WaveSelectWaveData = void 0
    }
    static Create(e) {
        var t = new TrapDefenseMonsterViewModel;
        return t.Model = e, t
    }
    OnViewClose() {
        this.Qjc = void 0
    }
    GetTabList() {
        return [{
            TabType: 0,
            TabNameKey: "TrapDefense_MonsterType"
        }, {
            TabType: 1,
            TabNameKey: "TrapDefense_MonsterWave"
        }]
    }
    GetMonsterMap() {
        return 0 < this.kGr.size || ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAllMonsterConfigList()
            .forEach(e => {
                e = TrapDefenseMonsterData_1.TrapDefenseMonsterData.Create(e);
                this.kGr.set(e.Id, e)
            }), this.kGr
    }
    GetMonsterBodyMap() {
        return this.$jc.size <= 0 && ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAllMonsterBodyList()
            .forEach(e => {
                this.$jc.set(e.Id, e)
            }), this.$jc
    }
    GetMonsterTagMap() {
        return this.Wjc.size <= 0 && ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAllMonsterTagList()
            .forEach(e => {
                this.Wjc.set(e.Id, e)
            }), this.Wjc
    }
    GetMonsterTypeDataList(e = !0) {
        return this.Hjc.length <= 0 && (ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAllMonsterRiskList()
            .forEach(e => {
                e = TrapDefenseMonsterTypeData_1.TrapDefenseMonsterTypeData.Create(e);
                this.Hjc.push(e), this.MonsterTypeDataMap.set(e.Id, e)
            }), this.Hjc.sort((e, t) => t.Id - e.Id)), e ? this.jod() : this.Hjc
    }
    jod() {
        const s = new Set;
        this.GetMonsterWaveDataList()
            .forEach(e => {
                e.GetMonsterDataList()
                    .forEach(e => {
                        s.add(e)
                    })
            });
        const t = [];
        return this.Hjc.forEach(e => {
            let a = !1;
            e.GetMonsterDataList(!1)
                .forEach(e => {
                    var t = s.has(e);
                    a = a || t, e.SetIsInTheInstance(t)
                }), a && t.push(e)
        }), t
    }
    GetMonsterWaveDataList() {
        if (void 0 === this.Qjc) {
            this.GetMonsterMap();
            const s = this.LevelData,
                r = new Map;
            if (s) {
                this.Qjc = [];
                const n = [];
                n.push(...ConfigManager_1.ConfigManager.TrapDefenseConfig.GetWaveListByLevelId(s.Id)), n.sort((e,
                    t) => e.WaveId - t.WaveId);
                var e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetCsvMainConfigByMonsterWaveMainId(s.Config
                    .MonsterWaveMainId);
                let a = 0;
                const i = s.Config.LoopStartWaveId;
                e.forEach(e => {
                    var t = Math.max(e.RepeatTimes, 1);
                    Array.from({
                            length: t
                        })
                        .flatMap(() => e.Ids)
                        .forEach(e => {
                            var t;
                            r.has(e) || (t = ConfigManager_1.ConfigManager.TrapDefenseConfig
                                    .GetCsvWaveConfigByWaveId(e), r.set(t.Id, t)), (i <= 0 || a < i) &&
                                (t = TrapDefenseMonsterWaveData_1.TrapDefenseMonsterWaveData.Create(r
                                        .get(e), ++a), e = a === i, t.SetWaveConfig(n[a - 1]), this.Qjc
                                    .push(t), t.SetIsEndlessStart(e), e) && t.SetEndlessWaveDesc(s
                                    .Config.LoopStartWaveDesc)
                        })
                })
            }
        }
        return this.Qjc ?? []
    }
    SetJumpTabType(e) {
        this.JumpTabType = e
    }
    SetSelectLevelData(e) {
        this.LevelData = e ?? ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData(), this.Qjc =
            void 0, this.WaveSelectMonsterData = void 0, this.WaveSelectWaveData = void 0
    }
    SetIsInstance(e) {
        this.IsInstance = e
    }
    IsSameLevel(e) {
        return !!this.IsInstance && (e ?? this.LevelData?.Id) === ModelManager_1.ModelManager.TrapDefenseModel
            .GetCurInstToLevelData()
            ?.Id
    }
    SetWaveSelectMonsterData(e, t) {
        this.WaveSelectWaveData = e, this.WaveSelectMonsterData = t
    }
    IsSameWaveAndMonster(e, t) {
        return this.WaveSelectWaveData?.Wave === e.Wave && this.WaveSelectMonsterData?.Id === t.Id
    }
}
exports.TrapDefenseMonsterViewModel = TrapDefenseMonsterViewModel;
//# sourceMappingURL=TrapDefenseMonsterViewModel.js.map
