"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackOptionProxy = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
class DangoBrawlBackpackOptionProxy
{
    constructor(e, i, t, a, n, s, r)
    {
        this.Wim = void 0;
        this.RBS = void 0;
        this.wBS = void 0;
        this.LBS = void 0;
        this.Hxe = void 0;
        this.bs_ = void 0;
        this.PBS = void 0;
        this.BtnConfimSequencePlayer = void 0;
        this.OnClickOptionRevert = () =>
        {
            DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || this.AbS?.Execute(DangoBrawlDefine_1.EDangoBrawlOptionType.Revoke)
        };
        this.OnClickOptionSell = () =>
        {
            var e;
            DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || (e = this.Phy()) !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && !0 === this.AbS?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Sell, e) && this.AbS.Execute(DangoBrawlDefine_1.EDangoBrawlOptionType.Sell, e)
        };
        this.OnClickOptionRotate = () =>
        {
            var e;
            DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || (e = this.wTv?.IsFsmBlocking ? this.wTv?.FsmSourceUid ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId : this.Phy()) !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && !0 === this.AbS?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Rotate, e) && this.AbS?.Execute(DangoBrawlDefine_1.EDangoBrawlOptionType.Rotate, e)
        };
        this.OnClickOptionConfim = () =>
        {
            DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || !0 === this.AbS?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim) && this.AbS.Execute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim)
        };
        this.tm = () =>
        {
            this.RefreshOptionButtons()
        };
        this.vPS = e =>
        {
            this.RefreshOptionButtons()
        };
        this.bBS = e =>
        {
            switch (e)
            {
                case DangoBrawlDefine_1.EDangoBrawlOptionType.Revoke:
                    this.OnClickOptionRevert();
                    break;
                case DangoBrawlDefine_1.EDangoBrawlOptionType.Sell:
                    this.OnClickOptionSell();
                    break;
                case DangoBrawlDefine_1.EDangoBrawlOptionType.Confim:
                    this.OnClickOptionConfim();
                    break;
                case DangoBrawlDefine_1.EDangoBrawlOptionType.Rotate:
                    this.OnClickOptionRotate()
            }
        };
        this.Wim = e;
        this.RBS = i;
        this.wBS = t;
        this.LBS = a;
        this.Hxe = n;
        this.bs_ = s;
        this.PBS = r
    }
    get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()
    }
    get Iay()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetInteractionFsm()
    }
    get AbS()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetOperationDispatcher()
    }
    Start()
    {
        this.kyr();
        this.yWe()
    }
    Destroy()
    {
        this.SWe();
        this.jyr()
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShortcutKey; this.bBS);
        this.wBS?.OnClickCallBack.Bind(this.OnClickOptionRevert);
        this.LBS?.OnClickCallBack.Bind(this.OnClickOptionSell);
        this.Hxe?.OnClickCallBack.Bind(this.OnClickOptionRotate);
        this.bs_?.OnClickCallBack.Bind(this.OnClickOptionConfim)
    }
    SWe()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShortcutKey; this.bBS);
        this.wBS?.OnClickCallBack.Unbind();
        this.LBS?.OnClickCallBack.Unbind();
        this.Hxe?.OnClickCallBack.Unbind();
        this.bs_?.OnClickCallBack.Unbind()
    }
    kyr()
    {
        this.jyr();
        var e = this.bs_?.GetRootComponent();
        void 0 !== e && (this.BtnConfimSequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(e))
    }
    jyr()
    {
        this.BtnConfimSequencePlayer?.Clear();
        this.BtnConfimSequencePlayer = void 0
    }
    Phy()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetContext().GetSelection();
        return e?.Source === DangoBrawlDefine_1.EDragSourceKind.Bag ? e.Id : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    RefreshOptionButtons()
    {
        var e = this.Phy();
        i = e !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        t = this.Iay?.IsHolding() ?? !1;
        a = this.Iay?.IsSticky() ?? !1;
        n = t && this.wTv?.FsmPayLoadSource !== DangoBrawlDefine_1.EDragSourceKind.Bag;
        s = t && (this.AbS?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim) ?? !1);
        s = (this.wBS?.GetRootComponent()?.SetUIActive(t); this.bs_?.GetRootComponent()?.SetUIActive(t); this.bs_?.GetRootComponent()?.SetUIItemAlpha(s ? 1 : .5); this.BtnConfimSequencePlayer?.PlaySequencePurely(s ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackOptionUsable : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackOptionUnusable); this.AbS?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Sell, e) ?? !1);
        this.LBS?.GetRootComponent()?.SetUIActive(i && !n && s);
        this.Uhy(e);
        this.Hxe?.GetRootComponent()?.SetUIActive(i || t);
        this.RBS?.SetUIActive(!a && (i || n || t))
    }
    Uhy(e)
    {
        void 0 !== this.PBS && (e === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId || void 0 === (e = this.Wim.BagpackData?.GetItem(e)) ? this.PBS.SetText("0") : (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e.MyConfigId)?.Price ?? 0; this.PBS.SetText(Math.floor(e / 2).toString())))
    }
}
exports.DangoBrawlBackpackOptionProxy = DangoBrawlBackpackOptionProxy;
//# sourceMappingURL=DangoBrawlBackpackOptionProxy.js.map
