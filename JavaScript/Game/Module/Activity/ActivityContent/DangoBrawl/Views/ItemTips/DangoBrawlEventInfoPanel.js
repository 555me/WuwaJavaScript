"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlEventInfoPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlEventTips_1 = require("./DangoBrawlEventTips");
class DangoBrawlEventInfoPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.QJS = void 0;
        this.RS = !1;
        this.x$S = void 0;
        this.XJS = [];
        this.btu = () =>
        {
            DangoBrawlEventInfoPanel.YJS() && !this.RS && (this.J$S(); this.QJS?.ShowTips(!1))
        };
        this.Rtu = () =>
        {
            DangoBrawlEventInfoPanel.YJS() && !this.RS && this.zJS()
        };
        this.JJS = () =>
        {
            this.J$S();
            this.RS ? (this.RS = !1; this.QJS?.Hide()) : (this.RS = !0; this.QJS?.ShowTips(!0))
        };
        this.ZJS = () =>
        {
            this.RS = !1;
            this.J$S()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.JJS]]
    }
    async OnBeforeStartAsync()
    {
        this.QJS = new DangoBrawlEventTips_1.DangoBrawlEventTips, await this.QJS.CreateByActorAsync(this.GetItem(3).GetOwner());
        this.QJS.SetUiActive(!1);
        this.QJS.SetKeepOpenItem(this.GetButton(0)?.GetRootComponent());
        this.QJS.OnTipsClosed = this.ZJS;
        var i = this.GetButton(0);
        i?.OnPointEnterCallBack.Bind(this.btu), i?.OnPointExitCallBack.Bind(this.Rtu)
    }
    OnBeforeDestroy()
    {
        this.J$S();
        var i = this.GetButton(0);
        i?.OnPointEnterCallBack.Unbind(), i?.OnPointExitCallBack.Unbind(), void 0 !== this.QJS && (this.QJS.OnTipsClosed = void 0)
    }
    async Refresh(i)
    {
        var t = this.GetTexture(1);
        s = this.GetTexture(2);
        e = (t.SetUIActive(!1); s.SetUIActive(!1), [t, s]);
        r = [];
        h = [];
        for (const v of i)
        {
            var n;
            a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetShopEvtConfigById(v);
            void 0 !== a && a.IsShowTips && (n = r.length, r.push(v), n < e.length) && h.push(this.SetTextureAsync(a.Icon, e[n]))
        }
        await Promise.all(h);
        var i = r.length;
        o = (this.XJS.splice(0); this.XJS.push(...r), 0 < i);
        t = (t.SetUIActive(o), i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
        s.SetUIActive(t);
        this.QJS.Refresh([...r])
    }
    GetLatestEventIconAbsPos(i)
    {
        if (0 !== this.XJS.length && this.XJS[this.XJS.length - 1] === i)
        {
            const t = this.XJS.length - 1;
            i = 0 == (i = t) ? this.GetTexture(1) : 1 == i ? this.GetTexture(2) : void 0;
            if (void 0 !== i && i.IsValid()) return [i.GetLGUISpaceAbsolutePosition(), t]
        }
    }
    HideTips()
    {
        this.J$S(), !(this.RS = !1) === this.QJS?.GetActive() && this.QJS.Hide()
    }
    static YJS()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    zJS()
    {
        this.J$S();
        this.x$S = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.x$S = void 0;
            this.RS || this.QJS?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    J$S()
    {
        this.x$S?.Remove();
        this.x$S = void 0
    }
}
exports.DangoBrawlEventInfoPanel = DangoBrawlEventInfoPanel;
//# sourceMappingURL=DangoBrawlEventInfoPanel.js.map
