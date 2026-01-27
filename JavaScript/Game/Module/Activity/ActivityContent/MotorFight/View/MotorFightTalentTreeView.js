"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightTalentTreeView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    LevelGeneralCommons_1 = require("../../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    RoleLevelUpSuccessController_1 = require("../../../../RoleUi/RoleLevel/RoleLevelUpSuccessController"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityFunctionalTypeA_1 = require("../../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    MotorFightTalentGridPanel_1 = require("./Item/MotorFightTalentGridPanel");
class MotorFightTalentTreeView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.Acg = void 0, this.rcg = [], this.lqe = void 0, this.m8t = void 0, this.BZa = void 0, this.CurSelectNode = void 0, this.ScrollView = void 0, this.Dcg = i => {
            this.CurSelectNode && this.CurSelectNode.SetToggleState(0), this.CurSelectNode = i, this.CurSelectNode.SetToggleState(1), this.Acg = i.Data, this.CNe.SelectedTalentNodeId = this.Acg.Id, this._$c(), this.PlayOrReplaySequence("Switch"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorFightActivity", 71, "摩托战斗天赋树界面选择天赋节点", ["nodeId", this.Acg.Id])
        }, this.Ucg = () => {
            var i = new MotorFightTalentGridPanel_1.MotorFightTalentGridPanel;
            return i.OnSelectTalentNode = this.Dcg, i
        }, this.tWt = () => {
            var i;
            this.CNe.GetTalentCoinNum() < this.CurSelectNode.Data.Cost ? (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.CNe.TalentTreeItemId), i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("ItemConsumption_Talent", i)) : ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.RequestUnlockTalentNode(this.CurSelectNode.Data.Id, () => {
                this._$c(), this.ScrollView?.RefreshByData(this.rcg);
                var i = {
                    Title: "MotorFightGame_TechTreeUnlock_01",
                    TextList: [{
                        TextId: this.Acg.Desc,
                        Params: this.Acg.DescParams.map(String)
                    }]
                };
                RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessEffectView(i)
            })
        }, this.AMo = () => {
            this.CNe.SelectedTalentNodeId = 0, this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UITexture],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.AMo), this.lqe.SetCurrencyItemList([this.CNe.TalentTreeItemId]), this.rcg = this.CNe.GetTalentTreeList(), this.ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.Ucg, void 0, !0);
        var i = [];
        i.push(this.ScrollView?.RefreshByDataAsync(this.rcg)), this.BZa = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, i.push(this.BZa.CreateByActorAsync(this.GetItem(8).GetOwner())), this.m8t = new ButtonItem_1.ButtonItem, this.m8t.SetFunction(this.tWt), i.push(this.m8t.CreateByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(i);
        const e = this.CNe.GetNextCanUnlockTalentId();
        i = this.rcg.findIndex(i => {
            for (const t of i)
                if (t.Id === e) return !0;
            return !1
        });
        this.ScrollView.LateScrollTo(this.ScrollView.GetItemByIndex(i)), this.BZa.SetButtonVisible(!1), this.SetItemIcon(this.GetTexture(7), this.CNe.TalentTreeItemId)
    }
    _$c() {
        this.SetSpriteByPath(this.Acg.Icon, this.GetSprite(3), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), this.Acg.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), this.Acg.Desc, ...this.Acg.DescParams);
        var i = this.CNe.GetTalentCoinNum() >= this.Acg.Cost,
            t = this.GetText(6),
            i = (t.SetText(this.Acg.Cost.toString()), t.SetChangeColor(!i, t.changeColor), this.CNe.IsPreNodeAllUnlock(this.Acg)),
            t = i && this.Acg.IsFinishPreCondition,
            i = (this.m8t?.SetUiActive(t && !this.Acg.IsUnLock), this.BZa?.SetUiActive(!t && !this.Acg.IsUnLock), this.GetItem(9)?.SetUIActive(this.Acg.IsUnLock), this.Acg.IsFinishPreCondition),
            t = i ? "MotorFightGame_TechTree_01" : LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(this.Acg.ConditionId);
        this.BZa?.SetTextByTextId(t)
    }
}
exports.MotorFightTalentTreeView = MotorFightTalentTreeView;
//# sourceMappingURL=MotorFightTalentTreeView.js.map