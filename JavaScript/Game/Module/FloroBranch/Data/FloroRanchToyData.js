"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchToyData = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FloroRanchTagData_1 = require("./FloroRanchTagData");
class FloroRanchToyData {
    constructor(e) {
        this.Lo = void 0, this.P4e = !0, this.Qmu = 0, this.TagData = new FloroRanchTagData_1.FloroRanchTagData, this.Lo = e, this.TagData.SetTagId(this.Lo.Tag)
    }
    UpdateUnLockState(e) {
        this.P4e = e
    }
    get IsUnLock() {
        return this.P4e
    }
    set ConditionId(e) {
        this.Qmu = e
    }
    get ConditionId() {
        return this.Qmu
    }
    get ConditionText() {
        return 0 === this.ConditionId ? "" : LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(this.ConditionId) ?? ""
    }
    get Id() {
        return this.Lo.Id
    }
    GetToyType() {
        return this.Lo.Type
    }
    GetName() {
        return this.Lo.Name
    }
    get Name() {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Lo.Name)
    }
    GetToyQualityData() {
        var e = this.Lo.RarityId;
        return ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRarity(e)
    }
    GetDeleteEarn() {
        return this.Lo.Remove
    }
    GetIcon() {
        return this.Lo.Icon
    }
    GetIsUnique() {
        return this.Lo.Unique
    }
    get Desc() {
        return this.TagData.Desc
    }
    GetRarity() {
        return this.Lo.RarityId
    }
    get IsAdaptAllRace() {
        return 0 === this.Lo.Race.length
    }
    GetRace() {
        var e = this.Lo.Race;
        return 0 === e.length ? -1 : e[0]
    }
    GetToyRaceData() {
        var e = this.GetRace();
        if (-1 !== e) {
            var t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
            if (t) return t.GetFloroRanchRaceData(e)
        }
    }
}
exports.FloroRanchToyData = FloroRanchToyData;
//# sourceMappingURL=FloroRanchToyData.js.map