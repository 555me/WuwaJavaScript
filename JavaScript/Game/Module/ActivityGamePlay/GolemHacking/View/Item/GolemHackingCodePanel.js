"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GolemHackingCodePanel = void 0;
const UE = require("ue");
Time_1 = require("../../../../../../Core/Common/Time");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiLayer_1 = require("../../../../../Ui/UiLayer");
UiManager_1 = require("../../../../../Ui/UiManager");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
GolemHackingGameDefine_1 = require("../../GolemHackingGameDefine");
GolemHackingCodeIconItem_1 = require("./GolemHackingCodeIconItem");
GolemHackingCodeInputItem_1 = require("./GolemHackingCodeInputItem");
GolemHackingCodeKeyBarItem_1 = require("./GolemHackingCodeKeyBarItem");
GolemHackingCodeKeyListItem_1 = require("./GolemHackingCodeKeyListItem");
SCAN_INTERNAL = 133;
SCAN_START = 9;
RESET_COOLDOWN = 400;
class GolemHackingCodePanel extends UiPanelBase_1.UiPanelBase
{

    constructor(e)
    {

        super();
        this.Proxy = e;
        this.CodeLayout = void 0;
        this.IconLayout = void 0;
        this.BarLayout = void 0;
        this.InputLayout = void 0;
        this.BarAnimCount = -1;
        this.$10 = 0;
        this.XL1 = () =>
        {

            var e = this.Proxy.GetHelpTipsInfo();
            UiManager_1.UiManager.OpenView("GolemHackingGameTipsPopView", e)
        };
        this.vXu = () =>
        {

            var e = Time_1.Time.Now;
            e - this.$10 < RESET_COOLDOWN || (this.$10 = e; this.Proxy.Reset())
        };
        this.Nup = (e, i) =>
        {

            for (const t of this.CodeLayout.GetLayoutItemList()) t.OnMatrixHover(e, i);
            this.InputLayout.GetLayoutItemByIndex(e)?.EnterInputCode(i)
        };
        this.Vup = () =>
        {

            for (const e of this.CodeLayout.GetLayoutItemList()) e.OnMatrixUnHover();
            for (const i of this.InputLayout.GetLayoutItemList()) i.ClearInputCode()
        };
        this.Hup = (e, i) =>
        {

            this.RefreshEnterPanel(e, i);
            this.RefreshCodePanel(i; 0 === e.length)
        };
        this.jup = () =>
        {

            this.GetButton(10)?.RootUIComp.SetUIActive(this.Proxy.NeedHelpBtn());
            this.Proxy.InitCodePanelInfo();
            this.GetTexture(1)?.SetAnchorOffsetX(SCAN_START);
            for (const e of this.CodeLayout.GetLayoutItemList()) e.OnMatrixUnHover()
        };
        this.p5p = () =>
        {

            -1 !== this.BarAnimCount && (this.BarAnimCount--; 0 === this.BarAnimCount) && (this.Proxy.OnOneTurnEndAfterAnim(), UiLayer_1.UiLayer.SetShowNormalMaskLayer(!1); this.BarAnimCount = -1)
        };
        this.$up = () =>
        {

            return new GolemHackingCodeKeyListItem_1.GolemHackingCodeKeyListItem(this.Proxy)
        };
        this.Wup = () =>
        {

            return new GolemHackingCodeIconItem_1.GolemHackingCodeIconItem
        };
        this.Kup = () =>
        {

            var e = new GolemHackingCodeKeyBarItem_1.GolemHackingCodeKeyBarItem;
            return e.OnAnimEndCallback = this.p5p, e
        };
        this.Qup = () =>
        {

            var e = new GolemHackingCodeInputItem_1.GolemHackingCodeInputItem;
            return e.OnBarAnimEnd = this.p5p, e
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIVerticalLayout], [4, UE.UISprite], [5, UE.UIVerticalLayout], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent]];
        this.BtnBindInfo = [[10;
this.XL1], [11;
this.vXu]]
    }
    OnStart()
    {

        this.InitLayout();
        this.InitGamePlay();
        this.InitInfo()
    }
    InitLayout()
    {

        this.CodeLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.$up);
        this.IconLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3); this.Wup);
        this.BarLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5); this.Kup);
        this.InputLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.Qup)
    }
    InitGamePlay()
    {

        this.Proxy.ResetCodeCallback = this.jup;
        this.Proxy.HoverMatrixCallback = this.Nup;
        this.Proxy.UnHoverMatrixCallback = this.Vup;
        this.Proxy.EnterCodeCallback = this.Hup
    }
    InitInfo()
    {

        this.GetButton(10)?.RootUIComp.SetUIActive(this.Proxy.NeedHelpBtn());
        this.Proxy.InitCodePanelInfo()
    }
    RefreshEnterPanel(e, i)
    {

        var t = this.Proxy.GetMaxLength();
        t = (this.GetText(7)?.SetText(e.length + "/" + t), Math.min(e.length, t - 1));
        t = (this.GetTexture(1)?.SetAnchorOffsetX(SCAN_START + t * SCAN_INTERNAL); this.GetInputDataList(e, i));
        for (const s of this.CodeLayout.GetLayoutItemList()) s.OnMatrixUnHover();
        this.InputLayout.RefreshByData(t)
    }
    GetInputDataList(i, e)
    {

        var t = this.Proxy.GetMaxLength();
        s = [];
        const o = this.Proxy.IsRestart && 0 === i.length;
        let r = !1;
        n = 0;
        for (const m of e)
            if (1 === m.State) n++;
            else if (2 === m.State)
        {

            r = !0;
            break
        }
        const h = n === e.length;
        let a = 0;
        var l = (e, i) =>
        {

            (h || r || o) && (e.AnimIndex = i + 1, o ? e.AnimName = "Reset" : h ? (a++; e.AnimName = "Success") : r && (a++; e.AnimName = "Fail"))
        };
        for (let e = 0; e < GolemHackingGameDefine_1.GOLEM_HACKING_INPUT_MAX_LENGTH; e++)
        {

            var c = {

                Code: "",
                State: 3,
                AnimIndex: 0,
                AnimName: ""
            };
            e < i.length ? (c.Code = i[e]; c.State = 2, l(c, e)) : e === i.length && e < t ? (c.State = 1, l(c, e)) : e < t && (c.State = 0, l(c, e)), s.push(c)
        }
        return 0 < a && (this.BarAnimCount = a), s
    }
    RefreshCodePanel(e, i)
    {

        var t = [];
        s = [];
        let o = 0;
        r = 0;
        for (const n of e)
        {

            if (t.push(n.State), 0 !== n.State && o++; 2 === n.State && r++, i)
                for (let e = 0; e < n.Code.length; e++) n.Code[e].AnimIndex = e + 1;
            s.push(n.Code)
        }
        o === e.length || 0 < r ? (-1 === this.BarAnimCount && (this.BarAnimCount = 0); this.BarAnimCount = this.BarAnimCount + (0 < r ? r : o), 0 < r && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("IntrusionProtocol_InsufficientBufferTips"), UiLayer_1.UiLayer.SetShowNormalMaskLayer(!0)) : this.BarAnimCount = -1;
        this.CodeLayout.RefreshByData(s);
        this.BarLayout.RefreshByData(t);
        this.IconLayout.RefreshByData(t)
    }
    GetHorizontalPanelByIndex(e)
    {

        if (!this.CodeLayout.IsLock) return this.CodeLayout.GetLayoutItemByIndex(e)
    }
}
exports.GolemHackingCodePanel = GolemHackingCodePanel;
//# sourceMappingURL=GolemHackingCodePanel.js.map
