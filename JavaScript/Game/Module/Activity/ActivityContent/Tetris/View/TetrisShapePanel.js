"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisShapePanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../Util/LguiUtil");
TerisDefine_1 = require("../TerisDefine");
class TetrisShapePanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.NeC = [];
        this.GgC = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    SetPoolManager(e)
    {

        this.GgC = e
    }
    RefreshView(o)
    {

        if (this.ClearItems(), o)
        {

            const n = this.GetItem(0);
            h = this.GetItem(1);
            let t = Number.MAX_VALUE;
            i = -Number.MAX_VALUE;
            s = Number.MAX_VALUE;
            r = -Number.MAX_VALUE;
            o.Offsets.forEach(e =>
            {

                e.Row < t && (t = e.Row), e.Row > i && (i = e.Row), e.Column < s && (s = e.Column), e.Column > r && (r = e.Column)
            });
            var e = r - s + 1;
            a = i - t + 1;
            const l = (TerisDefine_1.GRID_SIZE - e) / 2 - s;
            u = (TerisDefine_1.GRID_SIZE - a) / 2 - t;
            o.Offsets.forEach((e, t) =>
            {

                let i = 0;
                (2 === o.GemFill || 1 === o.GemFill && t === o.GemOffSet) && (i = o.GemType);
                t = {

                    ColorId: o.ColorId,
                    GemType: i
                };
                e = {

                    Row: e.Row + u,
                    Column: e.Column + l
                };
                this.VeC(n, h, e, t)
            })
        }
    }
    VeC(e, t, i, s)
    {

        var r = e.GetWidth();
        o = e.GetHeight();
        a = this.GgC.GetGrid(t);
        n = a.Grid;
        a = a.IsNew;
        let h = void 0;
        h = a ? LguiUtil_1.LguiUtil.CopyItem(e, t) : n.GetRootItem();
        e = r / 2 + i.Column * r;
        h.SetAnchorOffsetX(e);
        t = -o / 2 - i.Row * o;
        h.SetAnchorOffsetY(t), a ? this.HeC(h, n, s) : (this.NeC.push(n); n.SetUiActive(!0), n.Refresh(s))
    }
    async HeC(e, t, i)
    {

        await t.CreateThenShowByActorAsync(e.GetOwner(), e);
        this.NeC.push(t);
        t.SetUiActive(!0), t.Refresh(i)
    }
    GetAllListItems()
    {

        return this.NeC
    }
    ClearItems()
    {

        for (const e of this.NeC) this.GgC.ReturnGrid(e);
        this.NeC = []
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy();
        for (const e of this.NeC) this.GgC.ReturnGrid(e);
        this.NeC = []
    }
}
exports.TetrisShapePanel = TetrisShapePanel;
//# sourceMappingURL=TetrisShapePanel.js.map
