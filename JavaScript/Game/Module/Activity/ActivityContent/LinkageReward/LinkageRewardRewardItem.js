"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LinkageRewardRewardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LinkageRewardDayTextUtil_1 = require("./LinkageRewardDayTextUtil");
class LinkageRewardRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.gOe = void 0, this.y2p = 0, this.OnClickToGet = void 0, this
            .UFe = () => {
                this.S2p()
            }, this.hJs = () => {
                this.S2p()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.UFe]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(5);
        i && (this.gOe = new SmallItemGrid_1.SmallItemGrid, this.gOe.Initialize(i.GetOwner()), this.gOe
            .BindOnCanExecuteChange(() => !1), this.gOe.BindOnExtendToggleClicked(this.hJs), await Promise
            .resolve())
    }
    Refresh(i, t, e) {
        var s;
        this.Pe = i, this.GridIndex = e, this.M2p(), !i || (s = (ConfigManager_1.ConfigManager
                .LinkageRewardActivityConfig?.GetById(i.Id))
            ?.DropId ?? 0) <= 0 || (i = i.RewardState, this.E2p(i, e), (e = ConfigManager_1.ConfigManager
            .RewardConfig.GetDropPackagePreviewItemList(s)[0]) && this.gOe && (this.y2p = e[0].ItemId,
            s = {
                Data: this.Pe,
                Type: 4,
                ItemConfigId: e[0].ItemId,
                BottomText: e[1].toString(),
                IsLockVisible: 0 === i,
                IsReceivableVisible: !1,
                IsReceivedVisible: 2 === i
            }, this.gOe.Apply(s)))
    }
    GetNavigationFocusItem() {
        var i = this.GetButton(0)
            ?.RootUIComp;
        return i?.IsValid() || (i = this.gOe?.GetItemGridExtendToggle()
                ?.RootUIComp)
            ?.IsValid() ? i : (i = this.GetRootItem())
            ?.IsValid() ? i : void 0
    }
    M2p() {
        this.GetItem(6)
            ?.SetUIActive(!1), this.GetItem(7)
            ?.SetUIActive(!1), this.GetItem(8)
            ?.SetUIActive(!1), this.GetSprite(2)
            ?.SetUIActive(!1), this.GetSprite(3)
            ?.SetUIActive(!1), this.GetSprite(4)
            ?.SetUIActive(!1), this.GetText(1)
            ?.SetUIActive(!1), this.GetItem(9)
            ?.SetUIActive(!1)
    }
    E2p(i, t) {
        var e, s = 0 === i,
            r = 1 === i,
            a = 2 === i,
            s = (this.GetItem(6)
                ?.SetUIActive(s), this.GetSprite(2)
                ?.SetUIActive(s), this.GetText(1));
        s && (e = this.Pe?.RewardTime ?? 0, s.SetUIActive(0 < e), 0 < e) && (e = e.toString()
                .padStart(2, "0"), LguiUtil_1.LguiUtil.SetLocalTextNew(s, "Dreamchasers_SignDay", e), (0,
                    LinkageRewardDayTextUtil_1.applyLinkageRewardDayTextStyle)(s, i)), this.GetItem(7)
            ?.SetUIActive(r), this.GetSprite(3)
            ?.SetUIActive(r), this.GetItem(9)
            ?.SetUIActive(r), this.GetItem(8)
            ?.SetUIActive(a), this.GetSprite(4)
            ?.SetUIActive(a)
    }
    S2p() {
        1 === this.Pe?.RewardState ? this.OnClickToGet?.(this.Pe.Id, this.GridIndex, !1) : 0 < this.y2p &&
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.y2p)
    }
}
exports.LinkageRewardRewardItem = LinkageRewardRewardItem;
//# sourceMappingURL=LinkageRewardRewardItem.js.map
