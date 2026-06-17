"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonSignInMainView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MoonSignInController_1 = require("./MoonSignInController");
class MoonSignInMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.crd = void 0, this.SPe = void 0, this._Zl = () => {
            this.drd()
        }, this.mrd = () => {
            var i = MoonSignInController_1.MoonSignInController.GetData();
            i && (0 < i.GetCurrentItemCount() ? MoonSignInController_1.MoonSignInController
                .MoonPhaseRandomRequest(i.Id) : ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("MoonSignInItemCountNotEnough"))
        }, this.frd = () => {
            this.GetItem(7)
                .SetUIActive(!0), this.GetButton(13)
                ?.RootUIComp.SetUIActive(!0)
        }, this.OSd = () => {
            this.GetItem(7)
                .SetUIActive(!1), this.GetButton(13)
                ?.RootUIComp.SetUIActive(!1)
        }, this.grd = () => {
            this.Crd(!0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [13, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this._Zl],
            [4, this.mrd],
            [2, this.frd],
            [13, this.OSd]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [],
            t = this.GetItem(0),
            t = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem, i.push(this.lqe.CreateThenShowByActorAsync(
                    t.GetOwner())), MoonSignInController_1.MoonSignInController.GetData()
                ?.UseItemId);
        t && i.push(this.lqe.SetCurrencyItemList([t])), this.lqe.SetCurrencyItemVisible(!0), this.lqe
            .SetCloseCallBack(() => {
                this.CloseMe()
            }), this.crd = new MoonSignInIllustrated, i.push(this.crd.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), this.crd.OnClickSwitchWishBtnCallBack = this.grd, await Promise.all(i), this
            .SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnStart() {
        this.SPe?.BindSequenceCloseEvent(i => {
                "TjStart" === i && this.GetItem(6)
                    .SetUIActive(!1), "TjHideView" === i && this.crd?.SetUiActive(!1)
            }), this.GetButton(13)
            .RootUIComp.SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), 0 < (MoonSignInController_1.MoonSignInController.GetData()
                ?.GetCurrentItemCount() ?? 0) ? this.Crd() : this.drd()
    }
    OnBeforeShow() {
        this.mGe(), this.BNe()
    }
    mGe() {
        this.GetItem(7)
            .SetUIActive(!1);
        var i = MoonSignInController_1.MoonSignInController.GetData()
            ?.CurrentMoonId;
        i ? (i = ConfigManager_1.ConfigManager.MoonSignInConfig.GetPhaseOfMoonById(i)) && (this.GetItem(9)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.MoonName), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(8), i.BuffDes)) : this.GetItem(9)
            .SetUIActive(!1)
    }
    BNe() {
        this.GetItem(10)
            .SetUIActive(1 <= (MoonSignInController_1.MoonSignInController.GetData()
                ?.GetCurrentItemCount() ?? 0))
    }
    Crd(i = !1) {
        this.GetItem(6)
            .SetUIActive(!0), this.SPe?.PlayLevelSequenceByName("TjHideView"), i && this.SPe
            ?.PlayLevelSequenceByName("WishShowView", !0), this.BNe()
    }
    drd() {
        this.crd?.SetUiActive(!0), this.crd?.RefreshPhaseView(), this.SPe?.PlayLevelSequenceByName("TjStart", !
            0), this.SPe?.PlayLevelSequenceByName("WishHideView")
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0
    }
}
exports.MoonSignInMainView = MoonSignInMainView;
class MoonSignInIllustrated extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickSwitchWishBtnCallBack = void 0, this.prd = new Map, this.vrd = () => {
            this.OnClickSwitchWishBtnCallBack?.()
        }, this.YDo = () => {
            UiManager_1.UiManager.OpenView("MoonSignInRewardView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIText],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [12, this.vrd],
            [10, this.YDo]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        for (let i = 1; i <= 10; i++) {
            var e = new MoonSignInPhase;
            t.push(e.CreateThenShowByActorAsync(this.GetItem(i - 1)
                .GetOwner())), this.prd.set(i, e)
        }
        await Promise.all(t);
        for (let i = 1; i <= 10; i++) this.prd.get(i)
            ?.RefreshItem(i)
    }
    RefreshPhaseView() {
        for (let i = 1; i <= 10; i++) this.prd.get(i)
            ?.RefreshItemLockState();
        var i = MoonSignInController_1.MoonSignInController.GetData();
        i && (this.GetText(11)
            .SetText(i.GetMoonPhaseProgress()), this.GetItem(13)
            .SetUIActive(i.GetCanGetMoonGrandReward()))
    }
}
class MoonSignInPhase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yrd = 0, this.kqe = () => {
            var i = {
                MoonId: this.yrd
            };
            UiManager_1.UiManager.OpenView("MoonSignInDetailView", i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnUndeterminedClicked.Add(this.kqe)
    }
    RefreshItem(i) {
        var t = ConfigManager_1.ConfigManager.MoonSignInConfig.GetPhaseOfMoonById(i);
        t && (this.yrd = i, this.SetTextureShowUntilLoaded(t.Texture, this.GetTexture(1)), this
            .SetTextureShowUntilLoaded(t.Texture, this.GetTexture(2)), i = MoonSignInController_1
            .MoonSignInController.GetData()) && (t = i.CheckPhaseLock(this.yrd), this.GetExtendToggle(0)
            .SetToggleState(t ? 2 : 0))
    }
    RefreshItemLockState() {
        var i;
        this.yrd && (i = MoonSignInController_1.MoonSignInController.GetData()) && (i = i.CheckPhaseLock(this
                .yrd), this.GetExtendToggle(0)
            .SetToggleState(i ? 2 : 0))
    }
}
//# sourceMappingURL=MoonSignInMainView.js.map
