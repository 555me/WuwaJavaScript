"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SequenceUnlockPointManager = void 0;
const ItemInspectPointManager_1 = require("./ItemInspectPointManager");
class SequenceUnlockPointManager extends ItemInspectPointManager_1.ItemInspectPointManager
{

    constructor()
    {

        super(...arguments);
        this.pQu = 0;
        this.vQu = []
    }
    Init(t)
    {

        for (const e of t.Stages)
        {

            var s = [];
            for (const o of e.InteractPoints) s.push(this.CreatePoint(o));
            this.vQu.push(s)
        }
        if (0 < this.vQu.length)
            for (const i of this.vQu[0]) i.IsActive = !0
    }
    OnCheckPoint()
    {

        if (!(this.pQu >= this.vQu.length))
        {

            for (const t of this.vQu[this.pQu])
                if (!t.IsChecked) return;
            if (this.pQu++, !(this.pQu >= this.vQu.length))
                for (const s of this.vQu[this.pQu]) s.IsActive = !0
        }
    }
}
exports.SequenceUnlockPointManager = SequenceUnlockPointManager;
//# sourceMappingURL=SequenceUnlockPointManager.js.map
