"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueCommandAdditionRewardGot = void 0;
const SurvivorsRogueCommandBaseObtain_1 = require("./SurvivorsRogueCommandBaseObtain");
class SurvivorsRogueCommandAdditionRewardGot extends SurvivorsRogueCommandBaseObtain_1.SurvivorsRogueCommandBaseObtain
{

    constructor()
    {

        super(...arguments);
        this.StepSize = 1
    }
    ToString()
    {

        return `[AdditionRewardGot] Count: ${

this.Uwd().zTd.length
} `
    }
    OnBindView()
    {

        if (this.ViewProxy)
        {

            let o = !1;
            var r = new Set;
            for (const i of this.Uwd().zTd)
            {

                var t = i.VTd;
                switch (t.R5n)
                {

                    case "kTd":
                        o = !0;
                        break;
                    case "qTd":
                        var e = t.qTd.zys;
                        r.add(e)
                }
            }
            this.ViewProxy.GetRoleStatePanel()?.RoleGrid?.SetSelectOn(o);
            for (const s of r) this.ViewProxy.GetRoleStatePanel()?.GetWeaponGrid(s)?.SetSelectOn(!0)
        }
    }
    Uwd()
    {

        return this.Data.RJd.XTd
    }
    GetViewInfo()
    {

        var o = this.Uwd();
        return {

            CaptionId: "SurvivorPropObtain_ScreenName",
            TitleId: "SurvivorsItemAcquireAdditionallyTitle",
            ButtonId: "SurvivorsTreasure_ConfirtButton",
            ChooseData: this.GetChooseData(o),
            GoodsList: o.zTd
        }
    }
}
exports.SurvivorsRogueCommandAdditionRewardGot = SurvivorsRogueCommandAdditionRewardGot;
//# sourceMappingURL=SurvivorsRogueCommandAdditionRewardGot.js.map
