"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchCardData = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FloroRanchTagData_1 = require("./FloroRanchTagData");
class FloroRanchCardData {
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
    get IsDefaultUnlock() {
        var e = this.Lo.Race;
        return 0 === ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchRaceData(e).ConditionId && 0 === this.Qmu
    }
    get ConditionText() {
        var e = this.Lo.Race,
            e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchRaceData(e);
        return e.IsUnLock || 0 === e.ConditionId ? 0 === this.ConditionId ? "" : LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(this.ConditionId) ?? "" : LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e.ConditionId) ?? ""
    }
    get Id() {
        return this.Lo.Id
    }
    GetName() {
        return this.Lo.Name
    }
    get Name() {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Lo.Name)
    }
    get Desc() {
        return this.TagData.Desc
    }
    GetCardQualityData() {
        var e = this.Lo.RarityId;
        return ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRarity(e)
    }
    GetDeleteCost() {
        return this.Lo.Cost
    }
    GetIcon() {
        return this.Lo.Icon
    }
    GetRaceName() {
        var e = this.Lo.Race;
        return ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchRaceData(e).GetRaceName()
    }
    GetBasicSalary() {
        return this.Lo.Salary
    }
    GetRace() {
        return this.Lo.Race
    }
    GetRarity() {
        return this.Lo.RarityId
    }
    GetCardSalary() {
        return this.Lo.Salary
    }
    GetSpineAtlas() {
        return this.Lo.Spine
    }
    GetSpineData() {
        return this.Lo.SpineSkeletonData
    }
    GetEvolveItemOffsetY() {
        return this.Lo.EvolveItemOffsetY
    }
    GetCardDefaultDirection() {
        return this.Lo.Towards
    }
    GetCardSpecialEffect() {
        return this.Lo.SpeicalEffectshow
    }
    get IsShowInHandBook() {
        return this.Lo.Illustration
    }
    get IsSpecialPhantom() {
        return this.Lo.IsSpecial
    }
    get Video() {
        return this.Lo.Video
    }
    get HasNewLabel() {
        return !this.IsDefaultUnlock && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchCardInGameRedDot) ?? new Set).has(this.Id)
    }
}
exports.FloroRanchCardData = FloroRanchCardData;
//# sourceMappingURL=FloroRanchCardData.js.map