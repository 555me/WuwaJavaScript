"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuideConfig = exports.inputControllerType2IndexInConfig = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    GuideDungeonSetDefineByStrId_1 = require("../../../Core/Define/ConfigQuery/GuideDungeonSetDefineByStrId"),
    GuideDungeonTypeSetById_1 = require("../../../Core/Define/ConfigQuery/GuideDungeonTypeSetById"),
    GuideFocusNewByGuideId_1 = require("../../../Core/Define/ConfigQuery/GuideFocusNewByGuideId"),
    GuideGroupAll_1 = require("../../../Core/Define/ConfigQuery/GuideGroupAll"),
    GuideGroupById_1 = require("../../../Core/Define/ConfigQuery/GuideGroupById"),
    GuideStepById_1 = require("../../../Core/Define/ConfigQuery/GuideStepById"),
    GuideTipsByGuideId_1 = require("../../../Core/Define/ConfigQuery/GuideTipsByGuideId"),
    GuideTutorialAll_1 = require("../../../Core/Define/ConfigQuery/GuideTutorialAll"),
    GuideTutorialById_1 = require("../../../Core/Define/ConfigQuery/GuideTutorialById"),
    GuideTutorialPageById_1 = require("../../../Core/Define/ConfigQuery/GuideTutorialPageById"),
    MultiPlatformGuideStepById_1 = require("../../../Core/Define/ConfigQuery/MultiPlatformGuideStepById"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder");
exports.inputControllerType2IndexInConfig = new Map([
    [1, 0],
    [2, 1],
    [3, 2]
]);
class GuideConfig extends ConfigBase_1.ConfigBase {
        constructor() {
            super(...arguments), this.fJt = new UE.VectorDouble(0, 0, 0)
        }
        OnInit() {
            return !0
        }
        GetAllTutorial() {
            return GuideTutorialAll_1.configGuideTutorialAll.GetConfigList()
        }
        GetStep(e) {
            return GuideStepById_1.configGuideStepById.GetConfig(e)
        }
        GetGuideTutorialPage(e) {
            return GuideTutorialPageById_1.configGuideTutorialPageById.GetConfig(e)
        }
        GetGuideTutorialPageIds(e) {
            var e = this.GetGuideTutorial(e),
                r = e.PageReplaceConditionGroupId;
            return 0 < r && ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(r.toString(),
                void 0) ? e.ReplacePageId : e.PageId
        }
        GetGuideTutorial(e) {
            return GuideTutorialById_1.configGuideTutorialById.GetConfig(e)
        }
        GetGuideFocus(e) {
            return GuideFocusNewByGuideId_1.configGuideFocusNewByGuideId.GetConfig(e)
        }
        GetGuideTips(e) {
            return GuideTipsByGuideId_1.configGuideTipsByGuideId.GetConfig(e)
        }
        GetGuideText(e) {
            return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""
        }
        GetGuideDungeonSet(e) {
            return GuideDungeonSetDefineByStrId_1.configGuideDungeonSetDefineByStrId.GetConfig(e)
        }
        GetGuideDungeonTypeSet(e) {
            return GuideDungeonTypeSetById_1.configGuideDungeonTypeSetById.GetConfig(e)
        }
        GetGuideTopMiddleOffset() {
            return CommonParamById_1.configCommonParamById.GetIntArrayConfig("guide_top_middle_offset")
        }
        GetAllGroup() {
            return GuideGroupAll_1.configGuideGroupAll.GetConfigList()
        }
        GetGroup(e) {
            return GuideGroupById_1.configGuideGroupById.GetConfig(e)
        }
        GetOrderedStepIdsOfGroup(e, r) {
            const u = [];
            e = this.GetGroup(e);
            const i = exports.inputControllerType2IndexInConfig.get(r);
            return void 0 !== i && e?.Step.forEach(e => {
                "T" === this.GetStep(e)
                    .Controller[i] && u.push(e)
            }), u
        }
        GetBreakExcludeStepIdSetOfGroup(e) {
            e = this.GetGroup(e);
            return 0 < (e?.PriorityBreakExclude?.length ?? 0) ? new Set(e.PriorityBreakExclude) : void 0
        }
        GetMultiPlatformStepIdMapOfStep(e) {
            var e = MultiPlatformGuideStepById_1.configMultiPlatformGuideStepById.GetConfig(e),
                r = new Map;
            return r.set(1, Array.from(e?.KeyboardStepId ?? [])), r.set(2, Array.from(e?.GamepadStepId ?? [])), r
                .set(3, Array.from(e?.MobileStepId ?? [])), r
        }
        GetLimitRepeatStepSetOfGroup(e) {
            const r = new Set;
            return this.GetGroup(e)
                ?.LimitRepeat.forEach(e => {
                    r.add(e)
                }), r
        }
        GetMultiPlatformStepIdsOfGroup(e) {
            const r = [];
            return this.GetGroup(e)
                ?.MultiPlatformStep.forEach(e => {
                    r.push(e)
                }), r
        }
        GetGuideFocusCenterTextPos() {
            var e = CommonParamById_1.configCommonParamById.GetIntConfig("GuideFocusTextOffsetY");
            return this.fJt.Z = e, this.fJt
        }
    }(exports.GuideConfig = GuideConfig)
    .GmMuteTutorial = !1, GuideConfig.TabTag = "tab", GuideConfig.SlotTag = "slot";
//# sourceMappingURL=GuideConfig.js.map
