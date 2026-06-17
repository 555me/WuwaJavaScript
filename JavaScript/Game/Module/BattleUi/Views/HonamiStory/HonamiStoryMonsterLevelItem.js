"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryMonsterLevelItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    StateExtraItemBase_1 = require("../StateExtra/StateExtraItemBase");
class HonamiStoryMonsterLevelItem extends StateExtraItemBase_1.StateExtraItemBase {
    constructor() {
        super(...arguments), this.$sm = 0, this.PGc = 0, this.Wft = 0, this.G2e = 0, this.Wsm = e => {
            e = this.$sm + e + ModelManager_1.ModelManager.HonamiStoryModel.MonsterBaseEnhanceLevel;
            this.pmt(e, this.PGc)
        }, this.Qsm = (e, t) => {
            this.pmt(this.Wft, t)
        }
    }
    OnInitExtraParams(e) {
        var e = e.HonamiStoryLevel,
            t = ModelManager_1.ModelManager.HonamiStoryModel.PlayerData.PowerLevel ?? 0,
            s = (this.$sm = e, ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevel),
            e = e + (ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevelMap?.get(s)
                ?.MonsterEnhanceLevel ?? 0) + ModelManager_1.ModelManager.HonamiStoryModel
            .MonsterBaseEnhanceLevel;
        this.pmt(e, t, !0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .OnHonamiStoryPowerLevelUpdate, this.Qsm) || EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnHonamiStoryPowerLevelUpdate, this.Qsm), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.OnHonamiStoryPollutionUpdate, this.Wsm) || EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnHonamiStoryPollutionUpdate, this.Wsm)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite]
        ]
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryPowerLevelUpdate, this.Qsm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryPollutionUpdate, this.Wsm)
    }
    pmt(e, t, s = !1) {
        this.PGc = t;
        t = this.Ksm(e, t);
        !s && this.G2e === t || (this.Xsm(t), this.G2e = t), !s && this.Wft === e || (this.GetText(0)
            .SetText(e.toString()), this.Wft = e)
    }
    Xsm(e) {
        let t = "#a5f3cbff",
            s = "#a5f3cb99";
        1 === e ? (t = "#f8dc97ff", s = "#fae8bd99") : 2 === e && (t = "#f47d89ff", s = "#90586099"), this
            .GetText(0)
            .SetColor(UE.Color.FromHex(t));
        e = UE.Color.FromHex(s);
        this.GetSprite(1)
            .SetColor(e), this.GetSprite(2)
            .SetColor(e), this.GetSprite(3)
            .SetColor(e)
    }
    Ksm(e, t) {
        t -= e;
        return t > ModelManager_1.ModelManager.HonamiStoryModel.MonsterLevelSafeOffset ? 0 : t < ModelManager_1
            .ModelManager.HonamiStoryModel.MonsterLevelDangerOffset ? 2 : 1
    }
}
exports.HonamiStoryMonsterLevelItem = HonamiStoryMonsterLevelItem;
//# sourceMappingURL=HonamiStoryMonsterLevelItem.js.map
