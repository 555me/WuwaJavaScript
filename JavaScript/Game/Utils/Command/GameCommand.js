"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommandSwallowInvoker = exports.CommandInvoker = exports.GameCommandFactory = void 0;
const Queue_1 = require("../../../Core/Container/Queue");
class GameCommandWithValidators
{

    constructor()
    {

        this.Validators = new Set
    }
    AddValidator(e)
    {

        this.Validators.add(e)
    }
    RemoveValidator(e)
    {

        this.Validators?.delete(e)
    }
}
class GameCommandWithReceivers extends GameCommandWithValidators
{

    constructor(...e)
    {

        super();
        this.Params = void 0;
        this.Receivers = new Set;
        this.Params = e
    }
    AddReceiver(e)
    {

        this.Receivers.add(e)
    }
    RemoveReceiver(e)
    {

        this.Receivers.delete(e)
    }
}
class GameCommandBarely extends GameCommandWithValidators
{

    constructor(e, t, ...o)
    {

        super();
        this.Execute = void 0;
        this.Undo = void 0;
        this.Params = void 0;
        this.Execute = e;
        this.Undo = t;
        this.Params = o
    }
}
class GameCommandFactory
{

    static CreateGameCommandWithReceivers(...e)
    {

        return new GameCommandWithReceivers(...e)
    }
    static CreateGameCommandBarely(e, t, ...o)
    {

        return new GameCommandBarely(e, t, ...o)
    }
}
exports.GameCommandFactory = GameCommandFactory;
class CommandInvoker
{

    constructor()
    {

        this._kc = new Queue_1.Queue
    }
    SubmitCommand(e, t)
    {

        this._kc.Push(e), t && this.ExecuteAllCommand()
    }
    ExecuteAllCommand()
    {

        var o = [];
        for (let e = 0; t = this._kc.Size; e < t;
            ++e)
        {

            var a = this._kc.Get(e);
            if (a)
            {

                let e = !0;
                if (a.Validators)
                    for (const s of a.Validators)
                        if (!s.Validate())
                        {

                            o.push(a);
                            e = !1;
                            break
                        } if (!e) break;
                if (a && a.Params && (a.Execute && a.Execute(...a.Params), a.Receivers))
                    for (const r of a.Receivers) r.ReceiveExecute(...a.Params)
            }
        }
        this._kc.Clear();
        for (const e of o) this._kc.Push(e)
    }
    ClearAllCommand()
    {

        this._kc.Clear()
    }
    Undo()
    {}
}
class CommandSwallowInvoker extends(exports.CommandInvoker = CommandInvoker)
{

    SubmitCommand(e, t)
    {}
    ExecuteAllCommand()
    {}
    Undo()
    {}
}
exports.CommandSwallowInvoker = CommandSwallowInvoker;
//# sourceMappingURL=GameCommand.js.map
