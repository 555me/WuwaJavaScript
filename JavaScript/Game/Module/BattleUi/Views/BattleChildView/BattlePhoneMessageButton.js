"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattlePhoneMessageButton = void 0;
const UE = require("ue");
PhoneMessageButtonHelper_1 = require("../../../PhoneMessage/View/PhoneMessageButtonHelper");
BattleEntranceButton_1 = require("./BattleEntranceButton");
class BattlePhoneMessageButton extends BattleEntranceButton_1.BattleEntranceButton
{

    constructor()
    {

        super(...arguments);
        this.Vug = void 0
    }
    OnRegisterComponent()
    {

        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([2, UE.UISprite], [3, UE.UITexture], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UIItem], [7, UE.UINiagara])
    }
    OnStart()
    {

        super.OnStart();
        this.Vug = new PhoneMessageButtonHelper_1.PhoneMessageButtonHelper(this.RootItem; this.RootActor; this.GetItem(1); this.GetSprite(2); this.GetItem(4); this.GetTexture(5); this.GetItem(6); this.GetUiNiagara(7), (e, t) =>
        {

            this.SetTextureByPath(e, t)
        });
        this.Vug.Init()
    }
    Initialize(e)
    {

        super.Initialize(e)
    }
    OnShowBattleChildView()
    {

        super.OnShowBattleChildView();
        this.Vug?.OnShowBattleChildView()
    }
    OnHideBattleChildView()
    {

        super.OnHideBattleChildView();
        this.Vug?.OnHideBattleChildView()
    }
    Reset()
    {

        super.Reset();
        this.Vug?.Clear()
    }
    CheckAndPlayPhoneSequence()
    {

        this.Vug?.CheckAndPlayPhoneSequence()
    }
    PopShowHeadIcon()
    {

        this.Vug?.PopShowHeadIcon()
    }
    HideHeadIcon()
    {

        this.Vug?.HideHeadIcon()
    }
}
exports.BattlePhoneMessageButton = BattlePhoneMessageButton;
//# sourceMappingURL=BattlePhoneMessageButton.js.map
