"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TopBuffBuLing = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
TopBuffContainer_1 = require("./TopBuffContainer");
TopBuffItemBuLing_1 = require("./TopBuffItemBuLing");
tagIds = [-684077214, 1503565066, -2131570346, -1330179523, 1362022063, -963438012, -1745025559, 498792026];
class TopBuffBuLing extends TopBuffContainer_1.TopBuffContainer
{

    constructor()
    {

        super(...arguments);
        this.HYc = !1;
        this.x5e = [];
        this.PTm = 0;
        this.Zmt = (t, s) =>
        {

            this.HYc = !0
        }
    }
    async OnInitAsync()
    {

        var s = [];
        for (let t = 0; t < 4; t++)
        {

            var i = new TopBuffItemBuLing_1.TopBuffItemBuLing;
            s.push(i.CreateByResourceIdAsync("UiItem_BuffItemBuLing"; this.ParentItem));
            this.x5e.push(i)
        }
        await Promise.all(s);
        this.Ore();
        this.qYt(!0)
    }
    SetVisible(t)
    {

        for (const s of this.x5e) s.SetVisible(0, t)
    }
    Ore()
    {

        for (const t of tagIds) this.ListenForTagAddOrRemoveChanged(t; this.Zmt)
    }
    kre()
    {}
    Tick(t)
    {

        super.Tick(t);
        this.HYc && (this.qYt(); this.HYc = !1);
        for (const s of this.x5e) s.TickHiding(t)
    }
    qYt(e = !1)
    {

        var o = this.RoleData?.GameplayTagComponent;
        if (o)
        {

            var t;
            r = this.x5e.length;
            f = [0, 0, 0, 0];
            for (let t = 0; t < tagIds.length; t++)
            {

                var h = tagIds[t];
                o.HasTag(h) && (f[t % 4] = t < 4 ? 1 : 2)
            }
            let i = 0;
            for (const n of f) 0 < n && i++;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "卜灵能量条图标变化", ["", f]);
            4 === this.PTm && 4 === i && (t = this.x5e.shift(); this.x5e.push(t); t.GetRootItem().SetHierarchyIndex(this.x5e[2].GetRootItem().GetHierarchyIndex()));
            let s = -1;
            this.PTm - i == 2 && (s = i);
            this.PTm = i;
            for (let s = 0; s < i; s++)
            {

                let t = 0;
                0 === i ? t = 0 : 1 === i ? t = 2 : i - s <= 2 && (t = 1);
                this.x5e[s].Refresh(f[s], t, 0, !e)
            }
            for (let t = i; t < r; t++) - 1 !== s ? t === s ? this.x5e[t].Refresh(0, 0, 1, !e) : t === s + 1 ? this.x5e[t].Refresh(0, 0, 2, !e) : this.x5e[t].Refresh(0, 0, 0, !e) : this.x5e[t].Refresh(0, 0, 0, !e)
        }
        else
            for (const s of this.x5e) s.Refresh(0, 0, 0, !e)
    }
    OnDestroy()
    {

        this.kre();
        for (const t of this.x5e) t.Destroy()
    }
}
exports.TopBuffBuLing = TopBuffBuLing;
//# sourceMappingURL=TopBuffBuLing.js.map
