"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewCommonBaseCardComponent = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiAsyncTask_1 = require("../../../../../Ui/Base/UiAsyncTask"),
    PhantomArenaDefine_1 = require("../../../Battle/PhantomArenaDefine"),
    CardComponentBase_1 = require("../CardComponentBase"),
    CardElementItem_1 = require("../Item/CardElementItem");
class NewCommonBaseCardComponent extends CardComponentBase_1.CardComponentBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.aho = void 0, this.aOm = void 0, this.GFo = () => {
            this.Data?.OnPointerUp?.()
        }, this.sui = e => {
            this.Data?.OnToggleStateChanged?.(e)
        }, this.A5e = () => !this.Data?.CanToggleExecuteChange || this.Data.CanToggleExecuteChange()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [6, UE.UIItem],
            [5, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UITexture],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.aho = new CardElementItem_1.CardElementItem, await this.aho.CreateThenShowByActorAsync(this
            .GetItem(9)
            .GetOwner())
    }
    OnStart() {
        var e = this.GetExtendToggle(0);
        e.OnStateChange.Add(this.sui), e.CanExecuteChange.Bind(this.A5e), e.OnPointUpCallBack.Bind(this.GFo),
            this.GetTexture(11)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!1)
    }
    Refresh(e) {
        new UiAsyncTask_1.UiAsyncTask("Refresh", async () => {
                await this.RefreshAsync(e)
            })
            .Run()
    }
    async RefreshAsync(e) {
        this.Data = e, this.yqm(), this.RefreshElementIcon(), this.RefreshElementFrame(), this
            .RefreshToggleState(), this.RefreshLightItem(), this.hPu(), this.Mqm(), this.Eqm(), await this
            .RefreshCardFaceAsync()
    }
    yqm() {
        var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.Data.CardId);
        this.aOm = e.Type
    }
    mU1() {
        this.GetText(1)
            .SetText(this.Data.Attack.toString())
    }
    hOm() {
        this.GetText(3)
            .SetText(this.Data.Life.toString())
    }
    RGt() {
        this.GetText(4)
            .SetText(this.Data.Cost.toString())
    }
    RefreshElementIcon() {
        this.aho.Refresh(this.Data.Element, !1, 0)
    }
    RefreshElementFrame() {
        this.GetItem(8)
            .SetUIActive(0 !== this.Data.Element)
    }
    RefreshCardFace() {
        new UiAsyncTask_1.UiAsyncTask("Refresh", async () => {
                await this.RefreshCardFaceAsync()
            })
            .Run()
    }
    async RefreshCardFaceAsync() {
        const e = this.GetTexture(11);
        if (this.Data.ShowCardFaceTexture && this.Data.CardFaceTexturePath) {
            const e = this.GetTexture(11);
            e.SetUIActive(!1), await this.SetTextureAsync(this.Data.CardFaceTexturePath, e), e.SetUIActive(!0)
        } else e.SetUIActive(!1)
    }
    hPu() {
        var e = 1 === this.aOm;
        this.GetItem(12)
            ?.SetUIActive(e), e && (this.mU1(), this.hOm(), this.RGt())
    }
    Mqm() {
        var e = 3 === this.aOm;
        this.GetItem(14)
            ?.SetUIActive(e)
    }
    Eqm() {
        var e = 2 === this.aOm;
        this.GetItem(15)
            ?.SetUIActive(e), e && (e = ConfigManager_1.ConfigManager.PhantomArenaConfig
                .GetPhantomBattleCardConfig(this.Data.CardId)
                .InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_DurableMax), this.GetText(16)
                ?.SetText("" + e))
    }
    RefreshToggleState() {
        this.GetExtendToggle(0)
            .SetToggleState(this.Data.ToggleState ?? 0)
    }
    RefreshLightItem() {
        var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomArenaCardCoreCost(),
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.Data.CardId),
            e = t.Cost === e,
            s = 3 === t.Type,
            e = e || s ? 0 : t.Cost;
        this.GetItem(10)
            ?.SetUIActive(0 !== e), this.GetItem(5)
            ?.SetUIActive(e >= PhantomArenaDefine_1.COST_ONE), this.GetItem(6)
            ?.SetUIActive(e >= PhantomArenaDefine_1.COST_THREE), this.GetItem(7)
            ?.SetUIActive(e >= PhantomArenaDefine_1.COST_THREE)
    }
    RefreshOutlook() {
        this.RefreshElementFrame(), this.RefreshCardFace()
    }
}
exports.NewCommonBaseCardComponent = NewCommonBaseCardComponent;
//# sourceMappingURL=NewCommonBaseCardComponent.js.map
