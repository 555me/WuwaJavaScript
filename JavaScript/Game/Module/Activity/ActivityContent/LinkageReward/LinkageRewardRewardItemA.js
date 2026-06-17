"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LinkageRewardRewardItemA = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LinkageRewardActivityDefine_1 = require("./LinkageRewardActivityDefine");
class LinkageRewardRewardItemA extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.gOe = void 0, this.y2p = 0, this.OnClickToGet = void 0, this
            .hJs = () => {
                1 === this.Pe?.RewardState ? this.OnClickToGet?.(this.Pe.Id, this.GridIndex, !0) : 0 < this
                    .y2p && (this.yc0(), ControllerHolder_1.ControllerHolder.ItemController
                        .OpenItemTipsByItemId(this.y2p, !0, () => {
                            TimerSystem_1.TimerSystem.Next(() => {
                                this.yc0()
                            })
                        }))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(7);
        e && (this.gOe = new SmallItemGrid_1.SmallItemGrid, this.gOe.Initialize(e.GetOwner()), this.gOe
            .BindOnCanExecuteChange(() => !1), this.gOe.BindOnExtendToggleClicked(this.hJs), await Promise
            .resolve())
    }
    Refresh(e, i, t) {
        this.RefreshWithNextState(e, i, t, !1)
    }
    RefreshWithNextState(e, i, t, r) {
        this.Pe = e, this.GridIndex = t;
        var s, t = this.GetSprite(4),
            a = this.GetSprite(5),
            o = this.GetSprite(6),
            n = this.GetItem(8);
        t?.SetUIActive(!1), a?.SetUIActive(!1), o?.SetUIActive(!1), n?.SetUIActive(!1), !e || (s = (s =
                ConfigManager_1.ConfigManager.LinkageRewardActivityConfig?.GetById(e.Id))
            ?.KeepDropId && 0 < s.KeepDropId ? s.KeepDropId : s?.DropId ?? 0) <= 0 || (e = e.RewardState,
            this.iWp(r, 0 !== e), this.rWp(e), t?.SetUIActive(0 === e), a?.SetUIActive(1 === e), o
            ?.SetUIActive(2 === e), n?.SetUIActive(1 === e), (r = ConfigManager_1.ConfigManager.RewardConfig
                .GetDropPackagePreviewItemList(s)[0]) && this.gOe && (this.y2p = r[0].ItemId, t = {
                Data: this.Pe,
                Type: 4,
                ItemConfigId: r[0].ItemId,
                BottomText: r[1].toString(),
                IsLockVisible: 0 === e,
                IsReceivableVisible: !1,
                IsReceivedVisible: 2 === e
            }, this.gOe.Apply(t)))
    }
    iWp(i, t) {
        var e = [this.GetSprite(1), this.GetSprite(2), this.GetSprite(3)],
            r = e[1];
        if (e.forEach(e => e?.SetUIActive(i)), i && r) {
            const s = r.changeColor;
            e.forEach(e => {
                e && (e.changeColor = s, e.useChangeColor = t, e.SetChangeColor(t, s))
            })
        }
    }
    rWp(i) {
        const t = this.GetSprite(0);
        if (t) {
            let e = LinkageRewardActivityDefine_1.linkageRewardKeepItemBgSpriteIds.Lock;
            1 === i ? e = LinkageRewardActivityDefine_1.linkageRewardKeepItemBgSpriteIds.Select : 2 === i && (
                e = LinkageRewardActivityDefine_1.linkageRewardKeepItemBgSpriteIds.Finish);
            i = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e);
            i && (t.SetUIActive(!1), this.SetSpriteByPath(i, t, !1, void 0, () => {
                t.SetUIActive(!0)
            }))
        }
    }
    yc0() {
        var e = this.gOe?.GetItemGridExtendToggle()
            ?.RootUIComp;
        (e && e.IsValid() || (e = this.GetRootItem()) && e.IsValid()) && ControllerHolder_1.ControllerHolder
            .UiNavigationNewController?.SetNavigationFocusForView(e, !0)
    }
}
exports.LinkageRewardRewardItemA = LinkageRewardRewardItemA;
//# sourceMappingURL=LinkageRewardRewardItemA.js.map
