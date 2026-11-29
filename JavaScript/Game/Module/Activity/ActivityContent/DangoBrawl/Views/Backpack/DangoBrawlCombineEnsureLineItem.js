"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineEnsureLineItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityDangoBrawlData_1 = require("../../ActivityDangoBrawlData");
DangoBrawlCombineUtil_1 = require("../../Util/DangoBrawlCombineUtil");
DangoBrawlCombineEnsureLineItemButton_1 = require("./DangoBrawlCombineEnsureLineItemButton");
class DangoBrawlCombineEnsureLineItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wim = void 0;
        this.fhM = void 0;
        this.e0t = void 0;
        this.ChM = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.OpenParam instanceof ActivityDangoBrawlData_1.ActivityDangoBrawlData ? this.OpenParam : void 0;
        i instanceof ActivityDangoBrawlData_1.ActivityDangoBrawlData && (this.Wim = i), await Promise.all([this.phM()]);
        this.GetItem(2)?.SetUIActive(!1)
    }
    Refresh(i)
    {
        this.fhM = i;
        this.ZGe();
        this.owd()
    }
    vhM(i)
    {
        i = this.fhM.UidToLgui.get(i);
        if (void 0 !== i) return i
    }
    yhM(i, t)
    {
        var e;
        void 0 !== this.RootItem && this.RootItem.IsValid() ? (e = this.RootItem.GetLGUISpaceAbsolutePosition(); i.SetUIRelativeLocation(new UE.Vector(t.X - e.X, t.Y - e.Y, 0))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[CombineEnsureLine] SetChildLocalByLgui: RootItem invalid")
    }
    static ShM(i, t)
    {
        var e = t.X - i.X;
        t = t.Y - i.Y;
        return Math.sqrt(e * e + t * t)
    }
    async phM()
    {
        this.e0t = new DangoBrawlCombineEnsureLineItemButton_1.DangoBrawlCombineEnsureLineItemButton, await this.e0t.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(); this.Wim)
    }
    ZGe()
    {
        var i;
        t = this.e0t?.GetRootItem();
        void 0 !== t && t.IsValid() && void 0 !== this.RootItem && this.RootItem.IsValid() && (void 0 === (i = this.vhM(this.fhM.MainUid)) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[CombineEnsureLine] RefreshButton: mainLgui null", ["mainUid";
this.fhM.MainUid]); t.SetUIActive(!1)) : (this.yhM(t, i); this.e0t?.Refresh(this.fhM.Row); t.SetUIActive(!0)))
    }
    owd()
    {
        if (void 0 !== this.RootItem && this.RootItem.IsValid())
        {
            var t = this.fhM.Edges ?? [];
            this.MhM(t.length);
            for (const i of this.ChM) i.SetUIActive(!1);
            for (let i = 0; i < t.length && !(i >= this.ChM.length); i++)
            {
                var e, o;
                s = this.ChM[i];
                s.IsValid() && (e = this.vhM(t[i][0]); o = this.vhM(t[i][1]), void 0 === e || void 0 === o ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[CombineEnsureLine] RefreshLines: endpoint null", ["fromUid", t[i][0]], ["toUid", t[i][1]], ["fromNull", void 0 === e], ["toNull", void 0 === o]); s.SetUIActive(!1)) : (this.EhM(s, e, o); s.SetUIActive(!0)))
            }
        }
    }
    EhM(i, t, e)
    {
        this.yhM(i, t);
        i.SetWidth(DangoBrawlCombineEnsureLineItem.ShM(t, e));
        i.SetUIRelativeRotation(new UE.Rotator(0, DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.CalcCombineLineAngleDeg(t, e), 0))
    }
    MhM(i)
    {
        var t = this.GetItem(2);
        if (void 0 !== t && void 0 !== this.RootItem && this.RootItem.IsValid())
            for (; this.ChM.length < i;)
            {
                var e = LguiUtil_1.LguiUtil.CopyItem(t; this.RootItem);
                e.SetUIActive(!1);
                this.ChM.push(e)
            }
    }
}
exports.DangoBrawlCombineEnsureLineItem = DangoBrawlCombineEnsureLineItem;
//# sourceMappingURL=DangoBrawlCombineEnsureLineItem.js.map
