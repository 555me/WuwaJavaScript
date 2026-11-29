"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineViewGrid = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlViewCost_1 = require("./DangoBrawlViewCost");
class DangoBrawlCombineViewGrid extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.flM = [];
        this.gke = () => 1 !== this.GetExtendToggle(4)?.GetToggleState();
        this.N8e = i =>
        {
            1 !== i || void 0 === this.Pe || this.Pe.ItemId <= 0 || this.OnGridClick?.(this.Pe.ItemId; this.GetNavigationItem())
        }
    }
    get ItemId()
    {
        return this.Pe?.ItemId ?? 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UIExtendToggle], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [9, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.N8e]]
    }
    async OnBeforeStartAsync()
    {
        this.GetSprite(3)?.SetUIActive(!1);
        this.U1a = new DangoBrawlViewCost_1.DangoBrawlViewCost, await this.U1a.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        var i = this.GetExtendToggle(4);
        i?.CanExecuteChange.Unbind(), i?.CanExecuteChange.Bind(this.gke)
    }
    OnBeforeDestroy()
    {
        this.flM.length = 0
    }
    Refresh(i)
    {
        this.RefreshByGridData(i)
    }
    RefreshByGridData(i)
    {
        this.Pe = i;
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(i.ItemId);
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(t.Quality);
        this.SetTextureByPath(e.HandBookSmallItemIcon; this.GetTexture(0));
        this.SetTextureByPath(t.IconHandBook; this.GetTexture(1));
        this.U1a?.BindData(i.ItemId);
        this.GetItem(6).SetUIActive(i.IsExist);
        this.GetItem(7).SetUIActive(i.IsShop ?? !1);
        this.GetItem(9).SetUIActive(t.IsSpeItem);
        this.SetSelected(this.IsSelected?.(i.ItemId) ?? !1);
        this.ClM(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(i.ItemId, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0))
    }
    ClM(t)
    {
        var e = this.GetSprite(3);
        r = this.GetItem(2);
        if (e && r)
        {
            var s = e.GetHeight();
            a = e.RelativeLocation, [, i, h] = DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosBound(t);
            n = new UE.Vector(-i * s, h * s, 0);
            e.SetUIActive(!1);
            for (let i = 0; i < t.length; i++)
            {
                var o = t[i];
                o = a.op_Addition(new UE.Vector(o.ColIndex * s, -o.RowIndex * s, 0)).op_Addition(n);
                l = this.flM[i] ?? LguiUtil_1.LguiUtil.CopyItem(e, r);
                this.flM[i] || this.flM.push(l);
                l.SetUIActive(!0);
                l.SetUIRelativeLocation(o)
            }
            for (let i = t.length; i < this.flM.length; i++) this.flM[i].SetUIActive(!1)
        }
    }
    OnSelected(i)
    {
        this.SetSelected(!0)
    }
    OnDeselected(i)
    {
        this.SetSelected(!1)
    }
    SetSelected(i)
    {
        this.GetExtendToggle(4)?.SetToggleStateForce(i ? 1 : 0, !1)
    }
    GetNavigationItem()
    {
        return this.GetExtendToggle(4)?.RootUIComp
    }
}
exports.DangoBrawlCombineViewGrid = DangoBrawlCombineViewGrid;
//# sourceMappingURL=DangoBrawlCombineViewGrid.js.map
