"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayInput = void 0;
const DropCatchDefine_1 = require("../../DropCatchDefine");
class DropCatchGameplayInput
{

    constructor()
    {

        this.Glh = new Map;
        this.yvC = void 0;
        this.SvC = void 0
    }
    Init(t)
    {

        this.SvC = t
    }
    Set(t, i)
    {

        this.Glh.get(t) !== i && this.Glh.set(t, i)
    }
    Get(t)
    {

        if (void 0 !== this.yvC)
        {

            var i = this.Glh.get(this.yvC);
            if (void 0 !== i) return i
        }
        return t
    }
    Delete(t)
    {

        this.Glh.delete(t)
    }
    OnTick()
    {

        this.RefreshActiveSource()
    }
    RefreshActiveSource()
    {

        for (const t of DropCatchDefine_1.inputPriority)
            if (void 0 !== this.Glh.get(t))
            {

                this.yvC = t;
                break
            } this.SvC?.(this.yvC)
    }
}
exports.DropCatchGameplayInput = DropCatchGameplayInput;
//# sourceMappingURL=DropCatchGameplayInput.js.map
