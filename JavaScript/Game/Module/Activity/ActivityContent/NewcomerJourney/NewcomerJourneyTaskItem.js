"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewcomerJourneyTaskItem = void 0;
const UE = require("ue"),
    ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivitySmallItemGrid_1 = require("../../../Activity/ActivityContent/UniversalComponents/ActivitySmallItemGrid"),
    GeneralLogicTreeUtil_1 = require("../../../GeneralLogicTree/GeneralLogicTreeUtil"),
    MapUtil_1 = require("../../../Map/MapUtil"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    WorldMapController_1 = require("../../../WorldMap/WorldMapController"),
    ActivityNewcomerJourneyController_1 = require("./ActivityNewcomerJourneyController"),
    NEWCOMER_JOURNEY_TASK_BG = "T_TaskBg",
    NEWCOMER_JOURNEY_TASK_BG_B = "T_TaskBgB";
class NewcomerJourneyTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.CNe = void 0, this.bOe = void 0, this.iWg = () => {
            this.Pe && this.Pe.TaskData.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning &&
                this.Ju()
        }, this.qOe = () => {
            var e;
            this.Pe && this.CNe && this.Pe.TaskData.H6n === Protocol_1.Aki.Protocol.Bwu
                .Proto_ConditionTaskFinish && 0 < (e = this.CNe.GetChapterTaskList(this.Pe.ChapterId)
                    .filter(e => e.TaskData.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish)
                    .map(e => e.TaskData.s5n))
                .length && ActivityNewcomerJourneyController_1.ActivityNewcomerJourneyController
                .GetTaskReward(this.CNe.Id, e)
        }, this.W2e = () => {
            return new ActivitySmallItemGrid_1.ActivitySmallItemGrid
        }, this.BX0 = new Map([
            [1, "NewPlayer_Adventure_009"],
            [9, "NewPlayer_Adventure_010"],
            [3, "NewPlayer_Adventure_011"]
        ])
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIItem],
            [10, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.iWg],
            [4, this.qOe]
        ]
    }
    SetActivityData(e) {
        this.CNe = e
    }
    OnStart() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6), this.W2e)
    }
    Refresh(e, r, i) {
        this.Pe = e;
        var e = this.Pe.Config,
            t = this.Pe.TaskData.H6n,
            o = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning,
            a = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish,
            t = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken,
            l = this.Pe.TaskData,
            l = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.TaskText, l?.lMs, l?.j6n), this.jqe(e
                    .DropId, t), this.GetButton(3)
                .RootUIComp.SetUIActive(o), this.GetButton(4)
                .RootUIComp.SetUIActive(a), this.GetItem(5)
                .SetUIActive(t), this.GetItem(9)
                .SetUIActive(2 === e.TaskType), this.a90(e.TaskType));
        this.h90(l)
    }
    jqe(e, r) {
        var i = [];
        for (const o of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)) {
            var t = {
                Item: o,
                HasClaimed: r
            };
            i.push(t)
        }
        this.bOe.RefreshByData(i)
    }
    Ju() {
        if (this.Pe?.Config?.JumpTo) {
            let i = void 0,
                t = void 0;
            if (this.Pe.Config.JumpTo && this.Pe.Config.JumpTo.forEach((e, r) => {
                    i = r, t = e
                }), i && t) switch (i - 1) {
                case 0:
                    UiManager_1.UiManager.OpenView("QuestView", Number(t));
                    break;
                case 1:
                    this.kX0(Number(t));
                    break;
                case 2:
                    "RoleRootView" === t ? RoleController_1.RoleController.OpenRoleMainView(0) : UiManager_1
                        .UiManager.OpenView(t);
                    break;
                case 3:
                    var e = t;
                    RoleController_1.RoleController.OpenRoleMainView(0, 0, [], e);
                    break;
                case 4:
                    e = {
                        TabViewName: t,
                        Param: void 0
                    };
                    UiManager_1.UiManager.OpenView("CalabashRootView", e);
                    break;
                case 8:
                    this.l7c(Number(t));
                    break;
                case 9:
                    this.GX0(Number(t));
                    break;
                case 10:
                    this.qX0(Number(t));
                    break;
                case 11:
                    this.OX0(Number(t));
                    break;
                case 12:
                    SkipTaskManager_1.SkipTaskManager.RunByConfigId(Number(t))
            }
        }
    }
    GX0(r) {
        var i = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(),
            t = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(i);
        if (t) {
            let e = r;
            t = t.GetExploreAreaItemData(r);
            t && t.IsUnlocked() && !t.IsCompleted() || (e = 1), SkipTaskManager_1.SkipTaskManager.Run(23, i, e)
        }
    }
    qX0(e) {
        for (const i of ConfigManager_1.ConfigManager.QuestNewConfig.GetQuesTypesByMainType(e)) {
            var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestsByType(i.Id);
            if (0 < r.length) return void UiManager_1.UiManager.OpenView("QuestView", r[0].Id)
        }
        this.BX0.has(e) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(this.BX0
            .get(e))
    }
    kX0(e) {
        var e = ConfigManager_1.ConfigManager.MapConfig?.GetConfigMark(e);
        e && (e = {
            MarkType: e.ObjectType,
            MarkId: e.MarkId,
            OpenFogId: 0
        }, WorldMapController_1.WorldMapController.OpenView(1, !1, e))
    }
    OX0(i) {
        if (5 === i || 6 === i) {
            var t = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
            if (t) {
                var o, a = ConfigManager_1.ConfigManager.MapConfig.GetConfigMarkMap();
                let e = Number.MAX_VALUE,
                    r = -1;
                for (const l of a.values()) l.ObjectType === i && ModelManager_1.ModelManager.MapModel
                    .IsTeleportLocked(l.MarkId) && (o = Vector_1.Vector.Create(), MapUtil_1.MapUtil
                        .GetConfigPosition(l.EntityConfigId, o, l.RelativeDungeonId), o = Vector_1.Vector
                        .DistSquared(t, o), e > o) && (e = o, r = l.MarkId); - 1 !== r && this.kX0(r)
            }
        }
    }
    l7c(e) {
        var r = e;
        ModelManager_1.ModelManager.AdventureGuideModel.CheckTargetDungeonTypeCanShow(r) ? ControllerHolder_1
            .ControllerHolder.AdventureGuideController.OpenGuideView("DisposableChallengeView", Number(e)) : 0 <
            (e = ConfigManager_1.ConfigManager.AdventureModuleConfig?.GetSecondaryGuideDataConf(r)
                ?.ConditionGroupId ?? 0) && (r = ConditionGroupById_1.configConditionGroupById.GetConfig(e)
                ?.HintText) && !StringUtils_1.StringUtils.IsEmpty(r) ? (e = MultiTextLang_1.configMultiTextLang
                .GetLocalTextNew(r) ?? "", ControllerHolder_1.ControllerHolder.GenericPromptController
                .ShowPromptByCode("UnlockCondition", e)) : ControllerHolder_1.ControllerHolder
            .GenericPromptController.ShowPromptByCode("NotOpen")
    }
    a90(e) {
        e = 2 === e ? NEWCOMER_JOURNEY_TASK_BG_B : NEWCOMER_JOURNEY_TASK_BG;
        return ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e) ?? ""
    }
    h90(e) {
        var r = this.GetTexture(8);
        r && this.SetTextureByPath(e, r)
    }
}
exports.NewcomerJourneyTaskItem = NewcomerJourneyTaskItem;
//# sourceMappingURL=NewcomerJourneyTaskItem.js.map
