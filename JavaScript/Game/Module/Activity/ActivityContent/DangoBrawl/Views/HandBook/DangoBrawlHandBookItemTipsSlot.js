"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookItemTipsSlot = exports.EItemComponents = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlGeneralStar_1 = require("../DangoBrawlGeneralStar");
var EItemComponents;
! function (t)
{
    t[t.TogItem = 0] = "TogItem";
    t[t.ContentBlurGrid = 1] = "ContentBlurGrid";
    t[t.TemplateBlurGrid = 2] = "TemplateBlurGrid";
    t[t.TexIcon = 3] = "TexIcon";
    t[t.PnlRaycast = 4] = "PnlRaycast";
    t[t.ContentStar = 5] = "ContentStar";
    t[t.StarItem = 6] = "StarItem";
    t[t.PnlLine = 7] = "PnlLine";
    t[t.PnlCombineLine = 8] = "PnlCombineLine";
    t[t.PnlFrame = 9] = "PnlFrame"
}(EItemComponents = exports.EItemComponents || (exports.EItemComponents = {}));
class DangoBrawlHandBookItemTipsSlot extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ETt = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.flM = [];
        this.RTv = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EItemComponents.TogItem, UE.UIExtendToggle], [EItemComponents.ContentBlurGrid, UE.UIItem], [EItemComponents.TemplateBlurGrid, UE.UIItem], [EItemComponents.TexIcon, UE.UITexture], [EItemComponents.ContentStar, UE.UIItem], [EItemComponents.StarItem, UE.UIItem]]
    }
    OnStart()
    {
        this.GetItem(EItemComponents.TemplateBlurGrid)?.SetUIActive(!1);
        this.GetItem(EItemComponents.StarItem)?.SetUIActive(!1);
        this.GetItem(EItemComponents.ContentStar)?.SetUIActive(!1)
    }
    async RefreshAsync(t)
    {
        this.ETt = t;
        var e = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(t, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0);
        t = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(t, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0);
        this.ClM(e);
        this.YYl(e);
        this.rcM(), await Promise.all([this.ocM();
this.ncM(t)]);
        this.GetExtendToggle(EItemComponents.TogItem)?.SetToggleState(2, !1);
        this.GetItem(EItemComponents.ContentStar)?.SetUIActive(!0)
    }
    MTv()
    {
        return this.GetItem(EItemComponents.TemplateBlurGrid).GetHeight()
    }
    ClM(n)
    {
        var i = this.GetItem(EItemComponents.TemplateBlurGrid);
        s = this.GetItem(EItemComponents.ContentBlurGrid);
        a = this.MTv();
        i.SetUIActive(!1);
        s.SetUIActive(!0);
        for (let e = 0; e < n.length; e++)
        {
            var o;
            r = n[e];
            r = new UE.Vector(r.ColIndex * a, -r.RowIndex * a, 0);
            let t = e < this.flM.length ? this.flM[e] : void 0;
            void 0 === t && (o = LguiUtil_1.LguiUtil.CopyItem(i, s); t = o; this.flM.push(t));
            t.SetUIActive(!0);
            t.SetUIRelativeLocation(r)
        }
        for (let t = n.length; t < this.flM.length; t++) this.flM[t].SetUIActive(!1)
    }
    async ncM(t)
    {
        var e = this.ETt;
        await this.scM(t.length);
        e === this.ETt && this.acM(t)
    }
    async scM(t)
    {
        var e = t - this.RTv.length;
        if (!(e <= 0))
        {
            var n = this.GetItem(EItemComponents.StarItem);
            i = this.GetItem(EItemComponents.ContentStar);
            s = (n.SetUIActive(!1), []);
            for (let t = 0; t < e; t++)
            {
                var a;
                o = LguiUtil_1.LguiUtil.CopyItem(n, i);
                void 0 !== o && (o.SetUIActive(!1); a = new DangoBrawlGeneralStar_1.DangoBrawlGeneralStar; this.RTv.push(a), s.push(a.CreateThenShowByActorAsync(o.GetOwner())))
            }
            0 < s.length && await Promise.all(s)
        }
    }
    acM(e)
    {
        var n = this.MTv();
        for (let t = 0; t < this.RTv.length; t++)
        {
            var i;
            s = this.RTv[t];
            t >= e.length ? (s.GetRootItem()?.SetUIActive(!1); s.SetStarVisible(!1)) : (i = e[t]; s.GetRootItem()?.SetUIActive(!0); s.SetUiRelativeLocation(new UE.Vector2D(i.ColIndex * n, -i.RowIndex * n)); s.SetStarVisible(!1))
        }
    }
    async ocM()
    {
        var t, e;
        n = this.GetTexture(EItemComponents.TexIcon);
        void 0 !== n && (n.SetUIActive(!1), void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ETt))) && (e = t.Icon) && (await this.SetTextureAsync(e, n); n.SetSizeFromTexture(); n.SetUIActive(!0))
    }
    rcM()
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ETt)?.IconHandBookScale2 ?? 1;
        this.GetTexture(EItemComponents.TexIcon)?.SetRelativeScale3D(new UE.Vector(t, t, t))
    }
    YYl(t)
    {
        let e = 0;
        n = 0;
        for (const s of t) s.ColIndex > e && (e = s.ColIndex), s.RowIndex > n && (n = s.RowIndex);
        var t = this.MTv();
        i = this.GetRootItem();
        i?.SetWidth((e + 1) * t), i?.SetHeight((n + 1) * t)
    }
}
exports.DangoBrawlHandBookItemTipsSlot = DangoBrawlHandBookItemTipsSlot;
//# sourceMappingURL=DangoBrawlHandBookItemTipsSlot.js.map
