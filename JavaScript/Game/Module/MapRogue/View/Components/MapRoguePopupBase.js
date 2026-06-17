"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapRoguePopupBase = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    MapRogueMoodBar_1 = require("../MapRogueMoodBar"),
    MapRoguePanelLv_1 = require("./MapRoguePanelLv"),
    MapRogueTitleItem_1 = require("./MapRogueTitleItem"),
    LV_CHANGE_DELAY = 500;
class MapRoguePopupBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelSequencePlayer = void 0, this.CaptionItem = void 0, this.PanelLv =
            void 0, this.MapTitleItem = void 0, this.MoodBar = void 0, this.OnMaskClick = void 0, this.B6e =
        () => {
                ControllerHolder_1.ControllerHolder.MapRogueController.OpenExploreEnd()
            }, this.XTt = () => {
                this.OnMaskClick?.()
            }, this.JGn = () => {
                ControllerHolder_1.ControllerHolder.MapRogueController.OpenMapHelpView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.UIItem],
            [0, UE.UIItem],
            [1, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.XTt]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.CaptionItem
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.CaptionItem.SetCloseCallBack(this.B6e), this.CaptionItem
            .SetHelpCallBack(this.JGn), e.push(this.CaptionItem.SetCurrencyItemList([ModelManager_1.ModelManager
                .MapRogueModel.GetRogueCurrencyItemId()
            ])), this.MapTitleItem = new MapRogueTitleItem_1.MapRogueTitleItem, e.push(this.MapTitleItem
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), this.PanelLv = new MapRoguePanelLv_1.MapRoguePanelLv, e.push(this.PanelLv
                .CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner())), this.MoodBar = new MapRogueMoodBar_1.MapRogueMoodBar, e.push(this.MoodBar
                .CreateThenShowByResourceIdAsync("UiItem_MoodBar", this.GetItem(1))), await Promise.all(e), this
            .LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .SetMaskButtonVisible(!1), this.CaptionItem.SetHelpBtnActive(!0)
    }
    OnBeforeShow() {
        var e = ModelManager_1.ModelManager.MapRogueModel.GameInfo;
        if (e) {
            this.MoodBar.SetLimit(e.MoodMin, e.MoodMax), this.MoodBar.SetCurrentValue(e.Mood);
            var i = e.TeamLvAnim;
            this.PanelLv.SetLv(i, !1);
            const t = e.TeamLv;
            i !== t && TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this.PanelLv.SetLv(t, !0)
            }, LV_CHANGE_DELAY)
        }
    }
    SetMaskButtonVisible(e) {
        this.GetButton(3)
            .RootUIComp.SetUIActive(e)
    }
    SetHelpCallBack(e) {
        this.CaptionItem?.SetHelpCallBack(e)
    }
}
exports.MapRoguePopupBase = MapRoguePopupBase;
//# sourceMappingURL=MapRoguePopupBase.js.map
