"use strict";
var __decorate = this && this.__decorate || function(e, t, r, i) {
    var a, s = arguments.length,
        n = s < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, r, i);
    else
        for (var o = e.length - 1; 0 <= o; o--)(a = e[o]) && (n = (s < 3 ? a(n) : 3 < s ? a(t, r, n) : a(t, r)) || n);
    return 3 < s && n && Object.defineProperty(t, r, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AchievementSearchGroupData = exports.AchievementSearchData = exports.AchievementGroupData = exports.AchievementCategoryData = exports.AchievementData = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Descriptors_1 = require("../../../Core/CrossDataSource/Descriptors"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    StringBuilder_1 = require("../../../Core/Utils/StringBuilder"),
    PlatformSdkManagerNew_1 = require("../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager");
let AchievementData = class AchievementData {
        constructor(e) {
            this.FinishTime = void 0, this.gbe = 0, this.ube = -1, this.cbe = new Array, this.HasGetRewardState = !1, this.CurrentProgress = void 0, this.MaxProgress = void 0, this.Id = 0, this.nba = "-1", this.Id = e, this.gbe = ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementNextLink(this.Id)
        }
        SetLastLink(e) {
            this.ube = e
        }
        Phrase(e) {
            this.FinishTime = e.rvs, this.HasGetRewardState = e.ovs, this.CurrentProgress = e.nvs.tvs, this.MaxProgress = e.nvs.ivs, this.NYd(), this.sba()
        }
        sba() {
            var e = this.GetThirdPartyTrophyId();
            0 !== this.GetFinishState() && "-1" !== e && ControllerHolder_1.ControllerHolder.KuroSdkController.UnlockSdkTrophy(e)
        }
        GetId() {
            return this.Id
        }
        NYd() {
            "-1" === this.nba && (PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? this.nba = ConfigManager_1.ConfigManager.AchievementConfig.GetThirdPartyTrophyId(this.Id).toString() : Info_1.Info.IsIosPlatform() ? this.nba = ConfigManager_1.ConfigManager.AchievementConfig.GetExternalTrophyId(this.Id) : this.nba = ConfigManager_1.ConfigManager.AchievementConfig.GetGPExternalTrophyId(this.Id))
        }
        GetThirdPartyTrophyId() {
            return this.nba
        }
        RedPoint() {
            return 1 === this.GetFinishState() && !!this.GetShowState()
        }
        GetIconPath() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementIcon(this.Id)
        }
        IfSingleAchievement() {
            return -1 === this.gbe
        }
        GetShowState() {
            if (void 0 === this.MaxProgress) return !1;
            if (this.GetHiddenState() && 0 === this.GetFinishState()) return !1;
            if (-1 !== this.ube && 2 !== ModelManager_1.ModelManager.AchievementModel.GetAchievementData(this.ube).GetFinishState()) return !1;
            return !(2 === this.GetFinishState() && 0 < this.gbe)
        }
        GetHiddenState() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementHiddenState(this.Id)
        }
        GetReplaceDesc(e) {
            let t = this.GetDesc();
            var r = new StringBuilder_1.StringBuilder,
                i = CommonParamById_1.configCommonParamById.GetStringConfig("TutorialSearchColor"),
                i = (r.Append("<color="), r.Append(i?.toLowerCase() + ">"), r.Append(e), r.Append("</color>"), "" + e);
            return t = t.replace(i, r.ToString())
        }
        GetReplaceTitle(e) {
            let t = this.GetTitle();
            var r = new StringBuilder_1.StringBuilder,
                i = CommonParamById_1.configCommonParamById.GetStringConfig("TutorialSearchColor"),
                i = (r.Append("<color="), r.Append(i?.toLowerCase() + ">"), r.Append(e), r.Append("</color>"), "" + e);
            return t = t.replace(i, r.ToString())
        }
        GetDesc() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementDesc(this.Id)
        }
        GetTitle() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementTitle(this.Id)
        }
        GetMaxStar() {
            if (this.IfSingleAchievement()) {
                const t = ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementLevel(this.Id);
                return t
            }
            let e = ModelManager_1.ModelManager.AchievementModel.GetAchievementData(this.Id);
            for (; e?.gbe;) e = ModelManager_1.ModelManager.AchievementModel.GetAchievementData(e?.gbe);
            const t = ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementLevel(e.GetId());
            return t
        }
        GetFinishedStar() {
            var e, t;
            return this.GetShowState() ? (e = ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementLevel(this.Id), this.IfSingleAchievement() ? 2 === this.GetFinishState() || 1 === this.GetFinishState() ? e : 0 : (t = this.fbe(), 2 === this.GetFinishState() || 1 === this.GetFinishState() ? e + t : 0 === this.GetFinishState() ? t : (0 <= e - 1 ? e - 1 : 0) + t)) : 0
        }
        fbe() {
            let e = 0,
                t = this.ube;
            for (; - 1 !== t;) {
                var r = ModelManager_1.ModelManager.AchievementModel.GetAchievementData(t);
                e += ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementLevel(t), t = r.ube
            }
            return e
        }
        GetAchievementShowStar() {
            var e;
            return this.GetShowState() ? (e = ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementLevel(this.Id), this.IfSingleAchievement() || 2 === this.GetFinishState() || 1 === this.GetFinishState() ? e : 0 <= e - 1 ? e - 1 : 0) : 0
        }
        GetAchievementConfigStar() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementLevel(this.GetId())
        }
        GetCurrentProgress() {
            return this.CurrentProgress
        }
        GetMaxProgress() {
            return this.MaxProgress
        }
        GetRewards() {
            if (0 === this.cbe.length) {
                this.cbe = new Array;
                var e = ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementReward(this.Id);
                if (e)
                    for (var [t, r] of e) {
                        t = [{
                            IncId: 0,
                            ItemId: t
                        }, r];
                        this.cbe.push(t)
                    }
            }
            return this.cbe
        }
        GetAllFinishState() {
            return (0 === this.gbe || -1 === this.gbe) && 1 === this.GetFinishState()
        }
        GetNextLink() {
            return this.gbe
        }
        GetIfLastAchievement() {
            return !!this.IfSingleAchievement() || 0 === this.gbe
        }
        CanShowStarState() {
            return 2 === this.GetFinishState() || 1 === this.GetFinishState()
        }
        GetFinishState() {
            return this.HasGetRewardState ? 2 : 0 < this.FinishTime ? 1 : 0
        }
        GetFinishSort() {
            return 2 === this.GetFinishState() ? 0 : 1 === this.GetFinishState() ? 2 : 1
        }
        GetFinishTime() {
            return this.FinishTime
        }
        GetGroupId() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroup(this.Id)
        }
    },
    AchievementCategoryData = (__decorate([(0, Descriptors_1.CSharpField)("FinishTime")], AchievementData.prototype, "FinishTime", void 0), __decorate([(0, Descriptors_1.CSharpField)("HasGetRewardState")], AchievementData.prototype, "HasGetRewardState", void 0), __decorate([(0, Descriptors_1.CSharpField)("CurrentProgress")], AchievementData.prototype, "CurrentProgress", void 0), __decorate([(0, Descriptors_1.CSharpField)("MaxProgress")], AchievementData.prototype, "MaxProgress", void 0), __decorate([(0, Descriptors_1.CSharpDataUid)()], AchievementData.prototype, "Id", void 0), AchievementData = __decorate([(0, Descriptors_1.CSharpDataProxy)("", "AchievementData")], AchievementData), exports.AchievementData = AchievementData, class AchievementCategoryData {
        constructor(e) {
            this.Id = 0, this.Id = e
        }
        GetId() {
            return this.Id
        }
        GetFunctionType() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetCategoryFunctionType(this.Id)
        }
        GetOrignalTitle() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetCategoryOriginalTitle(this.Id)
        }
        GetTitle() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetCategoryTitle(this.Id)
        }
        GetTexture() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetCategoryTexture(this.Id)
        }
        GetSprite() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetCategorySprite(this.Id)
        }
        GetAchievementCategoryProgress() {
            let e = 0,
                t = 0;
            for (const i of ModelManager_1.ModelManager.AchievementModel.GetAchievementCategoryGroups(this.Id))
                for (const a of ModelManager_1.ModelManager.AchievementModel.GetGroupAchievements(i.GetId(), !1)) {
                    var r = a.GetFinishState();
                    a.GetHiddenState() && 0 === r || void 0 === a.GetMaxProgress() || (e++, 0 !== r && t++)
                }
            return Math.round(100 * t / e) + "%"
        }
    }),
    AchievementGroupData = (__decorate([(0, Descriptors_1.CSharpDataUid)()], AchievementCategoryData.prototype, "Id", void 0), AchievementCategoryData = __decorate([(0, Descriptors_1.CSharpDataProxy)("", "AchievementCategoryData")], AchievementCategoryData), exports.AchievementCategoryData = AchievementCategoryData, class AchievementGroupData {
        constructor(e) {
            this.Id = 0, this.HasGetRewardState = !1, this.FinishTime = 0, this.cbe = new Array, this.pbe = !1, this.IfUnLock = !1, this.Id = e
        }
        Phrase(e) {
            this.HasGetRewardState = e.ovs, this.FinishTime = e.rvs, this.IfUnLock = !0
        }
        GetId() {
            return this.Id
        }
        GetSort() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroupSort(this.Id)
        }
        GetTitle() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroupTitle(this.Id)
        }
        GetTexture() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroupIcon(this.Id)
        }
        GetSmallIcon() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroupSmallIcon(this.Id)
        }
        GetBackgroundIcon() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroupBackgroundIcon(this.Id)
        }
        GetCategory() {
            return ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroupCategory(this.Id)
        }
        GetFinishTime() {
            return this.FinishTime
        }
        GetShowState() {
            return !!this.IfUnLock && !!ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroupEnable(this.Id)
        }
        GetRewards() {
            if (!this.pbe) {
                this.cbe = new Array;
                var e = ConfigManager_1.ConfigManager.AchievementConfig.GetAchievementGroupReward(this.Id);
                if (e)
                    for (var [t, r] of e) {
                        t = [{
                            IncId: 0,
                            ItemId: t
                        }, r];
                        this.cbe.push(t)
                    }
                this.pbe = !0
            }
            return this.cbe
        }
        SmallItemRedPoint() {
            return !!this.RedPoint() || ModelManager_1.ModelManager.AchievementModel.GetGroupAchievementsIsRedDot(this.Id)
        }
        RedPoint() {
            return 1 === this.GetFinishState() && !(!this.GetShowState() || this.GetRewards().length <= 0)
        }
        GetCurrentProgress() {
            var e = ModelManager_1.ModelManager.AchievementModel.GetGroupAchievements(this.Id);
            let t = 0;
            return e.forEach(e => {
                0 !== e.GetFinishState() && t++
            }), t
        }
        GetMaxProgress() {
            var e = ModelManager_1.ModelManager.AchievementModel.GetGroupAchievements(this.Id);
            let t = 0;
            return e.forEach(e => {
                e.GetShowState() && t++
            }), t
        }
        GetFinishState() {
            return this.HasGetRewardState ? 2 : 0 < this.FinishTime ? 1 : 0
        }
        GetAchievementGroupProgress() {
            let e = 0,
                t = 0;
            for (const i of ModelManager_1.ModelManager.AchievementModel.GetGroupAchievements(this.Id, !1)) {
                var r = i.GetFinishState();
                i.GetHiddenState() && 0 === r || void 0 === i.GetMaxProgress() || (e++, 0 !== r && t++)
            }
            return Math.round(100 * t / e) + "%"
        }
    });
__decorate([(0, Descriptors_1.CSharpDataUid)()], AchievementGroupData.prototype, "Id", void 0), __decorate([(0, Descriptors_1.CSharpField)("HasGetRewardState")], AchievementGroupData.prototype, "HasGetRewardState", void 0), __decorate([(0, Descriptors_1.CSharpField)("FinishTime")], AchievementGroupData.prototype, "FinishTime", void 0), __decorate([(0, Descriptors_1.CSharpField)("IfUnLock")], AchievementGroupData.prototype, "IfUnLock", void 0), AchievementGroupData = __decorate([(0, Descriptors_1.CSharpDataProxy)("", "AchievementGroupData")], AchievementGroupData), exports.AchievementGroupData = AchievementGroupData;
class AchievementSearchData {
    constructor() {
        this.AchievementCategoryData = void 0, this.AchievementSearchGroupData = void 0, this.AchievementData = void 0
    }
}
exports.AchievementSearchData = AchievementSearchData;
class AchievementSearchGroupData {
    constructor() {
        this.AchievementGroupData = void 0, this.AchievementDataLength = 0
    }
}
exports.AchievementSearchGroupData = AchievementSearchGroupData;
//# sourceMappingURL=AchievementData.js.map