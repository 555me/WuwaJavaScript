"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.StepBaseItem = void 0;
const ue_1 = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    IQuest_1 = require("../../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    LevelGeneralContextDefine_1 = require("../../../../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelGeneralController_1 = require("../../../../../LevelGamePlay/LevelGeneralController"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GeneralLogicTreeController_1 = require("../../../../GeneralLogicTree/GeneralLogicTreeController"),
    MapUtil_1 = require("../../../../Map/MapUtil"),
    QuestUtil_1 = require("../../../../QuestNew/QuestUtil"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    MissionViewStepTextUtil_1 = require("../MissionViewStepTextUtil"),
    StepMotionArtTextController_1 = require("./StepMotionArtTextController");
class StepBaseItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, t) {
        super(), this.ViewId = e, this.StepId = t, this.StepControllers = new Map, this.DescribeTextComp =
            void 0, this.DistanceTextComp = void 0, this.StepReferenceSource = 0, this.ShowData = void 0, this
            .Config = void 0, this.DescribeTextVisible = !1, this.DistanceTextVisible = !1, this.rs = void 0,
            this.Qmt = () => {
                var e;
                return !this.StepControllers.get(0)
                    ?.Enable && !(!this.ShowData || !this.Config || (e = MissionViewStepTextUtil_1
                        .MissionViewStepTextUtil.GetStepTextByConfig(this.ShowData.Id, this.Config),
                        StringUtils_1.StringUtils.IsBlank(e)) || (this.DescribeTextComp.SetText(e), 0))
            }, this.UpdateDistanceText = () => {
                if (!this.ShowData || !this.Config || 0 !== this.ShowData.DataSource || 0 !== this.Config
                    .ShowSource) return !1;
                var i = this.ShowData.Id;
                if (!GeneralLogicTreeController_1.GeneralLogicTreeController.IsShowTrackDistance(i, this.Config
                        .QuestScheduleType)) return !1;
                i = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(i);
                if (!i) return !1;
                if (i.IsInTrackRange()) return !1;
                var s = i.GetModifyTrackAreaConfig(),
                    r = GeneralLogicTreeController_1.GeneralLogicTreeController.GetTitleTrackNodeId(this.Config
                        .QuestScheduleType),
                    n = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
                    n = MapUtil_1.MapUtil.GetDungeonsRelation(n, i.DungeonId);
                if (3 === n || 1 !== n && !this.DescribeTextVisible) {
                    if (i.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest) return !1;
                    n = i.GetTrackAreaInfo(r);
                    let e = "";
                    if (n) {
                        var o = ConfigManager_1.ConfigManager.AreaConfig.GetLevelOneAreaId(n),
                            o = 0 !== o ? o : n,
                            n = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(o);
                        if (!n) return !1;
                        e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n.Title) ?? n.Title
                    } else {
                        o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(i.DungeonId);
                        if (!o) return !1;
                        12 === o.InstSubType ? (n = o.EntranceEntities)
                            ?.length && (h = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(n[0]
                                .DungeonId)) && (n = ModelManager_1.ModelManager.CreatureModel.GetEntityData(n[
                                    0].EntranceEntityId, h.MapConfigId)
                                ?.AreaId ?? 0, h = 0 !== (h = ConfigManager_1.ConfigManager.AreaConfig
                                    .GetLevelOneAreaId(n)) ? h : n, n = ConfigManager_1.ConfigManager.AreaConfig
                                .GetAreaInfo(h)) && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n
                                .Title) ?? n.Title) : e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o
                                .MapName) ?? o.MapName
                    }
                    var h = i.GetNode(r);
                    let t = "CrossMapMissionTips";
                    return (s && (e = s.ModifyTrackAreaText, t = void 0), this.DescribeTextVisible ||
                            "ChildQuest" !== h?.NodeType || h.ChildQuestType !== IQuest_1.EChildQuest.PlayFlow
                            ) ? (this.Ktf(this.DistanceTextComp, t, e), !0) : (this.Ktf(this.DescribeTextComp,
                            t, e), !(this.DescribeTextVisible = !0))
                }
                n = i.GetNodeTrackPosition(r);
                return n ? QuestUtil_1.QuestUtil.SetTrackDistanceText(this.DistanceTextComp, n) : !!s && (this
                    .Ktf(this.DistanceTextComp, void 0, s.ModifyTrackAreaText), !0)
            }
    }
    get IsDescribeTextVisible() {
        var e = this.StepControllers.get(0);
        return e?.Enable ? e.CheckTextVisible() : this.DescribeTextVisible
    }
    get IsDistanceTextVisible() {
        return this.DistanceTextVisible
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, ue_1.UIText],
            [1, ue_1.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e;
        await super.OnBeforeStartAsync(), this.StepReferenceSource = this.OpenParam, this.DescribeTextComp =
            this.GetText(0), this.DescribeTextComp.OnSelfLanguageChange.Bind(this.Qmt), this.DescribeTextComp
            .SetUIActive(!1), this.DistanceTextComp = this.GetText(1), this.DistanceTextComp.SetUIActive(!1),
            0 === this.StepReferenceSource && (e = new StepMotionArtTextController_1
                .StepMotionArtTextController(this.DescribeTextComp.GetParentAsUIItem()), this.StepControllers
                .set(0, e))
    }
    OnAfterHide() {
        for (var [, e] of this.StepControllers) e.Hide()
    }
    OnBeforeDestroy() {
        this.DescribeTextComp?.OnSelfLanguageChange.Unbind(), this.ShowData = void 0, this.Config = void 0, this
            .DescribeTextComp = void 0, this.DistanceTextComp = void 0
    }
    OnTick(e) {
        if (this.IsShowOrShowing)
            for (var [, t] of this.StepControllers) t.OnTick(e)
    }
    CheckVisible() {
        return !(!this.Config || !this.ShowData) && LevelGeneralController_1.LevelGeneralController
            .CheckConditionNew(this.Config.ShowConditions, void 0, this.rs)
    }
    async Refresh(e, t) {
        this.ShowData = e, this.Config !== t && (this.Config = t, 0 === this.ShowData?.DataSource && (this.rs =
            LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(this.ShowData.BtType, this
                .ShowData.Id, this.ShowData.TreeConfigId)), this.Config && (this.Config
            .CurConditionTextIndex = this.Xfc(this.Config)), await this.OnConfigRefresh(this.ShowData,
            this.Config)), this.UpdateStepInfoAndSetActiveComp()
    }
    Xfc(t) {
        if (t && (!t.ShowConditions || !LevelGeneralController_1.LevelGeneralController.CheckConditionNew(t
                .ShowConditions, void 0, this.rs)) && t.ConditionText)
            for (let e = 0; e < t.ConditionText.length; e++) {
                var i = t.ConditionText[e];
                if (LevelGeneralController_1.LevelGeneralController.CheckConditionNew(i.Condition, void 0, this
                        .rs)) return e
            }
    }
    UpdateByConfig() {
        var e;
        this.Config && this.Config.CurConditionTextIndex !== (e = this.Xfc(this.Config)) ? 0 === this
            .StepReferenceSource ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .MissionPanelStepConditionIndexChange, this.ViewId, this.StepId, e) : this
            .OnStepConditionIndexChange(e) : this.UpdateStepInfoAndSetActiveComp()
    }
    async OnStepConditionIndexChange(e) {
        this.Config && (this.Config.CurConditionTextIndex = e), await this.OnConfigRefresh(this.ShowData, this
            .Config), this.UpdateStepInfoAndSetActiveComp()
    }
    UpdateStepInfo() {
        this.DescribeTextVisible = this.Qmt(), this.DistanceTextVisible = this.UpdateDistanceText()
    }
    UpdateStepInfoAndSetActiveComp() {
        this.CheckVisible() ? this.UpdateStepInfo() : (this.DescribeTextVisible = !1, this
                .DistanceTextVisible = !1), this.DescribeTextComp.SetUIActive(this.DescribeTextVisible), this
            .DistanceTextComp.SetUIActive(this.DistanceTextVisible)
    }
    CopyStepInfo(e) {
        var t;
        e.DescribeTextVisible && (t = e.GetDescribeComponentText(), this.DescribeTextComp.SetText(t), this
                .DescribeTextVisible = !StringUtils_1.StringUtils.IsBlank(t)), this.DescribeTextComp
            .SetUIActive(this.DescribeTextVisible), e.DistanceTextVisible && (t = e.GetDistanceComponentText(),
                this.DistanceTextComp.SetText(t), this.DistanceTextVisible = !StringUtils_1.StringUtils.IsBlank(
                    t)), this.DistanceTextComp.SetUIActive(this.DistanceTextVisible)
    }
    GetDescribeComponentText() {
        return this.DescribeTextComp.GetText()
    }
    GetDistanceComponentText() {
        return this.DistanceTextComp.GetText()
    }
    async OnConfigRefresh(e, t) {
        var i, s = [];
        for ([, i] of this.StepControllers) s.push(i.OnConfigRefresh(e, t));
        await Promise.all(s)
    }
    async OnReset() {
        await this.Refresh(void 0, void 0)
    }
    Ktf(e, t, i) {
        t ? LguiUtil_1.LguiUtil.SetLocalTextNew(e, t, i) : e.SetText(i)
    }
}
exports.StepBaseItem = StepBaseItem;
//# sourceMappingURL=StepBaseItem.js.map
