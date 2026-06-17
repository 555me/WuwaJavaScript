"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhoneMsgPhraseItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class PhoneMsgPhraseItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.OnClickDelegate = void 0;
        this.kqe = () =>
        {

            this.OnClickDelegate?.(this.GridIndex)
        };
        this.Lke = () => !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText]]
    }
    OnStart()
    {

        super.OnStart();
        var t = this.GetText(1);
        t = (t.bGameRichText = !0; t.richText = !0; this.GetExtendToggle(0));
        t.OnPointDownCallBack.Bind(this.kqe), t.CanExecuteChange.Bind(this.Lke)
    }
    Refresh(t, s, e)
    {

        this.Data = t;
        this.GetText(1).SetText(t)
    }
}
exports.PhoneMsgPhraseItem = PhoneMsgPhraseItem;
//# sourceMappingURL=PhoneMsgPhraseItem.js.map
