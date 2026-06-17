"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchGroupActionData = void 0;
const FloroRanchEntityActionSystem_1 = require("../../Entity/FloroRanchEntityActionSystem");
FloroRanchActionBase_1 = require("./FloroRanchActionBase");
FloroRanchAsyncActionBase_1 = require("./FloroRanchAsyncActionBase");
class FloroRanchGroupActionData extends FloroRanchAsyncActionBase_1.FloroRanchAsyncActionBase
{

    constructor()
    {

        super(...arguments);
        this.aCu = [];
        this.CPu = void 0
    }
    InitActionData(t)
    {

        this.aCu.length = 0;
        for (const s of t)
        {

            var o = FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.CreateActionData(s);
            this.aCu.push(o)
        }
    }
    async OnExecute()
    {

        for (const t of this.aCu)
        {

            if (this.CPu = t, await this.WaitIfPause(); this.CPu.IsExit()) return;
            if (await t.ExecuteAction(), await this.WaitIfPause(); this.CPu.IsExit()) return
        }
    }
    OnPause()
    {

        this.CPu && this.CPu.Pause()
    }
    OnResume()
    {

        this.CPu && this.CPu.Resume()
    }
    OnExit()
    {

        this.CPu && this.CPu.Exit();
        for (const t of this.aCu) t.Exit();
        this.aCu.length = 0
    }
    SetIgnoreCasterEntityAnim(t)
    {

        for (const o of this.aCu) o instanceof FloroRanchActionBase_1.FloroRanchActionDataBase && o.SetIgnoreCasterEntityAnim(t)
    }
}
exports.FloroRanchGroupActionData = FloroRanchGroupActionData;
//# sourceMappingURL=FloroRanchGroupActionData.js.map
