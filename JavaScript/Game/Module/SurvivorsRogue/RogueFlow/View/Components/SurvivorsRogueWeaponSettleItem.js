"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueWeaponSettleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ScrollingNumberTool_1 = require("../../../ScrollingNumberTool"),
    SurvivorsRogueUiDefine_1 = require("../../../SurvivorsRogueUiDefine"),
    SurvivorsRogueWeaponEvolveItem_1 = require("./SurvivorsRogueWeaponEvolveItem");
class SurvivorsRogueWeaponSettleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CBd = void 0, this.Data = void 0, this.rHd = new ScrollingNumberTool_1
            .ScrollingNumberTool, this.hqm = !1, this.pBd = () => {
                return new SurvivorsRogueWeaponEvolveItem_1.SurvivorsRogueWeaponEvolveItem
            }, this.Wpu = (i, t) => {
                "Start" === i && "Got" === t && this.PlayAnim()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIText],
            [8, UE.UIText],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await this.rHd.InitCurve()
    }
    OnStart() {
        this.CBd = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10), this.pBd, void 0), this
            .RootActor.OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnBeforeDestroy() {
        this.rHd.Clear(), this.RootActor.OnSequencePlayEvent.Unbind()
    }
    Refresh(i, t, e) {
        (this.Data = i)
        .IsDisable ? this.RAd() : i.IsLock ? this.wAd() : this.LAd()
    }
    PlayAnim() {
        this.hqm || (this.hqm = !0, !this.Data) || this.Data.IsLock || this.Data.IsDisable || (this.l6d(), this
            .rHd.StartScrolling())
    }
    RAd() {
        this.GetItem(0)
            .SetUIActive(!0), this.GetItem(1)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!1)
    }
    wAd() {
        this.GetItem(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!0), this.GetItem(3)
            .SetUIActive(!1)
    }
    LAd() {
        this.GetItem(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!0);
        var i, t = this.Data.WeaponData;
        t && (i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(t.ConfigId)) && (
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), SurvivorsRogueUiDefine_1.SURVIVORS_LV_KEY,
                t.Data.F6n), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i.Name), this.rHd.Init(0,
                t.Data.vDd, i => {
                    this.GetText(8)
                        .SetText(Math.round(i)
                            .toString())
                }), this.SetTextureShowUntilLoaded(i.Icon, this.GetTexture(4)))
    }
    l6d() {
        var t = this.Data.WeaponData;
        if (t) {
            var i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(t.ConfigId);
            if (i) {
                var e, r, s = [],
                    o = new Map;
                for ([e, r] of i.EvolveIds.entries()) o.set(r, e);
                var h, i = Array.from(o.values());
                for (let i = 0; i < t.Data.FTd.length; i++) {
                    var a = {
                        EvolveId: t.Data.FTd[i],
                        IsUnlock: !0,
                        ShowLine: 0 < i
                    };
                    s.push(a)
                }
                for (const n of i) t.Data.FTd.includes(n) || (h = {
                    EvolveId: n,
                    IsUnlock: !1,
                    ShowLine: 0 !== s.length
                }, s.push(h));
                this.CBd.RefreshByData(s, void 0, !0)
            }
        }
    }
}
exports.SurvivorsRogueWeaponSettleItem = SurvivorsRogueWeaponSettleItem;
//# sourceMappingURL=SurvivorsRogueWeaponSettleItem.js.map
