"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
PanelQteController_1 = require("../Module/PanelQte/PanelQteController");
class TsAnimNotifyPanelQte extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.QteId = 0;
        this.CheckAutonomousProxy = !1
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, r)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PanelQte", 17, "AN触发通用QTE");
        var t = e.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        if (this.CheckAutonomousProxy)
        {

            var s = t.CharacterActorComponent;
            if (!s?.Valid) return !1;
            if (!s.IsAutonomousProxy) return !1
        }
        s = (t?.CharacterActorComponent?.Entity)?.GetComponent(225).CreateAnimNotifyContent(r.GetName(); this.exportIndex);
        return PanelQteController_1.PanelQteController.StartAnimNotifyQte(this.QteId, e, s), !0
    }
    GetNotifyName()
    {

        return "通用QTE"
    }
}
exports.default = TsAnimNotifyPanelQte;
//# sourceMappingURL=TsAnimNotifyPanelQte.js.map
