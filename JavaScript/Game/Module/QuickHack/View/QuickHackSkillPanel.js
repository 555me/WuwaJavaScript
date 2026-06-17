"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackSkillPanel = void 0;
const QuickHackSkillItem_1 = require("./QuickHackSkillItem");
class QuickHackSkillPanel
{

    constructor()
    {

        this.det = [];
        this.YBi = void 0;
        this.NOe = -1
    }
    async InitSkillItemsAsync(t)
    {

        var i = [];
        for (const e of t)
        {

            var s = new QuickHackSkillItem_1.QuickHackSkillItem;
            this.det.push(s), i.push(s.CreateByActorAsync(e.GetOwner()))
        }
        await Promise.all(i)
    }
    GetItem(t)
    {

        return t < this.det.length ? this.det[t] : void 0
    }
    RefreshByData(i)
    {

        var s = this.det.length;
        e = i.length;
        for (let t = 0; t < s; t++)
        {

            var c;
            l = this.det[t];
            t >= e ? l.SetActive(!1) : (c = i[t], l.Refresh(c; t === this.NOe, t); l.SetActive(!0))
        }
    }
    Select(t)
    {

        t === this.NOe || t >= this.det.length || (this.YBi?.OnDeselected(); this.NOe = t; t = this.det[t], (this.YBi = t).OnSelected())
    }
}
exports.QuickHackSkillPanel = QuickHackSkillPanel;
//# sourceMappingURL=QuickHackSkillPanel.js.map
