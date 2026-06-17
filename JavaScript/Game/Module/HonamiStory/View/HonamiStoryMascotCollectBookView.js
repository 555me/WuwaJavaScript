"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryMascotCollectBookView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    HonamiStoryBozaiTalkPanel_1 = require("./Items/HonamiStoryBozaiTalkPanel"),
    MascotCollectBookMascotPanel_1 = require("./Items/MascotCollectBookMascotPanel"),
    MascotCollectBookStagePanel_1 = require("./Items/MascotCollectBookStagePanel"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class HonamiStoryMascotCollectBookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PopupCaption = void 0, this.CNe = void 0, this.tJl = 0, this.QVd = void 0,
            this.KVd = void 0, this.XVd = void 0, this.YVd = void 0, this.kfm = void 0, this.zVd = t => {
                this.tJl !== t && (this.tJl = t, this.aLn(), this.Og(), this.UiViewSequence?.PlaySequence(
                    "Desc_Switch"))
            }, this.nJd = () => {
                this.QVd.SetRedDotVisible(this.CNe.CanMascotCollectGetReward()), this.KVd.SetRedDotVisible(this
                    .CNe.CanAreaCollectGetReward());
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetRandomDialogData(8);
                this.kfm.SetTalkInfoTextAndPlayAudio(t)
            }, this.sJd = t => {
                this.KVd.SetRedDotVisible(this.CNe.CanAreaCollectGetReward())
            }, this.pvm = () => {
                this.UiViewSequence?.PlaySequence("Paper_Fall")
            }, this.V2i = () => {
                this.vvm(), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.CNe = ModelManager_1.ModelManager.HonamiStoryModel
            .GetActivityData(), this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)),
            this.PopupCaption.SetCloseCallBack(this.V2i), this.PopupCaption.SetHelpBtnActive(!0), this
            .PopupCaption.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HonamiStoryDefine_1
                    .HONAMI_HELP_WANTED)
            });
        var t = [];
        this.QVd = new MascotCollectBookToggleItem, t.push(this.QVd.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())), this.QVd.SetSelectType(0), this.QVd.BindToggleCallBack(this.zVd), this.KVd =
            new MascotCollectBookToggleItem, t.push(this.KVd.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), this.KVd.SetSelectType(1), this.KVd.BindToggleCallBack(this.zVd), this.XVd =
            new MascotCollectBookMascotPanel_1.MascotCollectBookMascotPanel, this.XVd.BindSwitchCallback(this
                .pvm), t.push(this.XVd.CreateByResourceIdAsync("UiItem_CollectBookVermisstInfo", this.GetItem(
                3))), this.YVd = new MascotCollectBookStagePanel_1.MascotCollectBookStagePanel, this.YVd
            .BindSwitchCallback(this.pvm), t.push(this.YVd.CreateByResourceIdAsync("UiItem_CollectBookStadtage",
                this.GetItem(3))), this.kfm = new HonamiStoryBozaiTalkPanel_1.HonamiStoryBozaiTalkPanel, t.push(
                this.kfm.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), await Promise.all(t)
    }
    OnBeforeShow() {
        this.tJl = 0, this.aLn(), this.Og(), this.QVd.SetRedDotVisible(this.CNe.CanMascotCollectGetReward()),
            this.KVd.SetRedDotVisible(this.CNe.CanAreaCollectGetReward());
        let t = 6;
        this.CNe.CheckMascotCollectFinished() && (t = 7);
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetRandomDialogData(t);
        this.kfm.SetTalkInfoTextAndPlayAudio(e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryMascotRewardReceive, this.nJd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryAreaSecretRewardReceive, this
                .sJd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryMascotRewardReceive, this.nJd),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryAreaSecretRewardReceive, this
                .sJd)
    }
    Og() {
        0 === this.tJl && this.XVd.InitPanel(), 1 === this.tJl && this.YVd.InitPanel(), this.XVd.SetActive(0 ===
            this.tJl), this.YVd.SetActive(1 === this.tJl)
    }
    aLn() {
        this.QVd.RefreshToggleItem(this.tJl), this.KVd.RefreshToggleItem(this.tJl)
    }
    vvm() {
        0 === this.tJl && this.XVd.CloseWithSequence(), 1 === this.tJl && this.YVd.CloseWithSequence()
    }
}
exports.HonamiStoryMascotCollectBookView = HonamiStoryMascotCollectBookView;
class MascotCollectBookToggleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.tJl = 0, this.pqe = void 0, this.Cke = () => {
            this.pqe?.(this.tJl)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Cke]
        ]
    }
    OnStart() {
        this.GetItem(1)
            .SetUIActive(!1)
    }
    SetSelectType(t) {
        this.tJl = t, this.RefreshToggleItem(this.tJl)
    }
    BindToggleCallBack(t) {
        this.pqe = t
    }
    SetRedDotVisible(t) {
        this.GetItem(1)
            .SetUIActive(t)
    }
    RefreshToggleItem(t) {
        t === this.tJl ? this.fPi() : this.JVd()
    }
    fPi() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1)
    }
    JVd() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
}
//# sourceMappingURL=HonamiStoryMascotCollectBookView.js.map
