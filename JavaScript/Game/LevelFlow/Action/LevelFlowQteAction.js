"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowQteAction = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowQteAction extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.EXd = 0;
        this.IXd = !1;
        this.TXd = !1;
        this.Bxl = void 0;
        this.bXd = void 0;
        this.RXd = void 0;
        this.$El = () =>
        {

            Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "Qte成功");
            this.IXd = !0;
            this.TXd = !0;
            this.Bxl = void 0;
            this.bXd ? (this.bXd.BindCompleteCallBack(this.wXd); this.bXd.Execute()) : this.FinishExecute(!0)
        };
        this.bxl = () =>
        {

            Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "Qte失败");
            this.IXd = !0;
            this.TXd = !1;
            this.Bxl = void 0;
            this.RXd ? (this.RXd.BindCompleteCallBack(this.LXd); this.RXd.Execute()) : this.FinishExecute(!0)
        };
        this.wXd = (t, i) =>
        {

            this.FinishExecute(i)
        };
        this.LXd = (t, i) =>
        {

            this.FinishExecute(i)
        }
    }
    Init(t, i, s)
    {

        return this.EXd = t;
        this.bXd = i;
        this.RXd = s, this
    }
    OnExecute()
    {

        this.Bxl?.IsActive() && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.Bxl.HandleId);
        this.IXd = !1;
        this.TXd = !1;
        this.Bxl = ControllerHolder_1.ControllerHolder.CommonQteController.StartQte(this.EXd; this.$El; this.bxl, 1)
    }
    OnTick(t)
    {

        this.IXd && (this.TXd ? this.bXd && this.bXd.Tick(t) : this.RXd && this.RXd.Tick(t))
    }
    OnComplete(t)
    {

        this.IXd = !1;
        this.TXd = !1;
        this.Bxl = void 0
    }
    OnReset()
    {

        this.bXd?.Reset();
        this.RXd?.Reset()
    }
}
exports.LevelFlowQteAction = LevelFlowQteAction;
//# sourceMappingURL=LevelFlowQteAction.js.map
