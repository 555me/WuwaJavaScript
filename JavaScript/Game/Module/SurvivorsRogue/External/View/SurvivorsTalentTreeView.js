"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsTalentTreeView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    SurvivorsActivityController_1 = require("../../Activity/SurvivorsActivityController"),
    SurvivorsTalentTreeAreaItem_1 = require("./SurvivorsTalentTreeAreaItem"),
    SurvivorsTalentTreeSkillInfoPanel_1 = require("./SurvivorsTalentTreeSkillInfoPanel"),
    SurvivorsTalentTreeSkillNodeItem_1 = require("./SurvivorsTalentTreeSkillNodeItem"),
    TALENT_TREE_COST_ITEM_ID = 80400003;
class SurvivorsTalentTreeView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mVd = void 0, this.ja_ = void 0, this.Pjd = void 0, this.lqe = void 0, this
            .fVd = void 0, this.ebl = void 0, this.Hea = void 0, this.dVd = e => {
                new UiAsyncTask_1.UiAsyncTask("TalentNodeUpdate", async () => {
                        await this.Ajd(e)
                    })
                    .Run()
            }, this.gVd = e => {
                var i = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData;
                i && e && e.Node && (e.OnClickToggleBack = this.Djd, i.CurrentSelectNode.NodeId !== this.ja_
                    .Node.NodeId || this.mVd ? i.CurrentSelectNode.NodeId === e.Node.NodeId && ((i = this
                            .Pjd.GetItemByIndex(e.Node.AreaId - 1)) && this.Pjd.LateScrollTo(i), this.mVd =
                        e, this.mVd.SelectNode()) : (this.mVd = this.ja_, this.mVd.SelectNode()))
            }, this.Djd = (e, i) => {
                this.ebl && this.ebl.SetToggleState(0), this.ebl = i, this.ebl.SetToggleState(1),
                    ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(this
                        .ebl.RootUIComp), this.Hea.StopSequenceByKey("Switch"), this.Hea
                    .PlayLevelSequenceByName("Switch"), new UiAsyncTask_1.UiAsyncTask("RefreshSkillInfo",
                    async () => {
                            await this.fVd.RefreshAsync(e)
                        })
                    .Run()
            }, this.CVd = () => {
                var e = new SurvivorsTalentTreeAreaItem_1.SurvivorsTalentTreeAreaItem;
                return e.OnAfterRefreshOneNode = this.gVd, e
            }, this.pcr = () => {
                var e = ModelManager_1.ModelManager.SurvivorsRogueModel.GetRogueActivityConfig()
                    .HelpId;
                void 0 !== e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.Jvt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e, i = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData;
        i && (i.CheckCurrentTalentTreeNode(), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.fVd =
            new SurvivorsTalentTreeSkillInfoPanel_1.SurvivorsTalentTreeSkillInfoPanel, this.ja_ =
            new SurvivorsTalentTreeSkillNodeItem_1.SurvivorsTalentTreeSkillNodeItem, this.Pjd =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.CVd,
                this.GetItem(2)
                .GetOwner()), e = [this.lqe.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.fVd.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.ja_.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())], await Promise.all(e), await this.ja_.RefreshNodeAsyncByData(i
                .GetFirstTalentNode()), this.ja_.OnClickToggleBack = this.Djd, e = [this.lqe
                .SetCurrencyItemList([TALENT_TREE_COST_ITEM_ID]), this.Pjd.RefreshByDataAsync(i
                    .AreaDataList)
            ], await Promise.all(e), this.lqe.SetHelpCallBack(this.pcr), this.lqe.SetCloseCallBack(this.Jvt)
            )
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueTalentNodeUpdate, this.dVd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRogueTalentNodeUpdate, this.dVd)
    }
    async Ajd(e) {
        var i = [];
        let t = void 0;
        this.ja_ && (i.push(this.ja_.RefreshNodeAsync()), e === this.ja_.Node.NodeId) && (t = this.ja_);
        for (const r of this.Pjd.GetScrollItemList())
            for (const s of r.NodeItemMap.values()) i.push(s.RefreshNodeAsync()), e === s.Node.NodeId && (t =
            s);
        await Promise.all(i), t && t.SelectNode()
    }
    OnBeforeShow() {
        SurvivorsActivityController_1.SurvivorsActivityController.CheckIsActivityClose()
    }
}
exports.SurvivorsTalentTreeView = SurvivorsTalentTreeView;
//# sourceMappingURL=SurvivorsTalentTreeView.js.map
