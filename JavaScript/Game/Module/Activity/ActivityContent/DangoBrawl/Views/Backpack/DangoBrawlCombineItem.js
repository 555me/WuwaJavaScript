"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiManager_1 = require("../../../../../../Ui/UiManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
class DangoBrawlCombineItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.$pt = void 0;
        this.afv = () =>
        {
            var e;
            void 0 === this.Pe || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfCombineUniqueWeapon(this.Pe) || (e = this.Pe, UiManager_1.UiManager.OpenView("DangoBrawlCombineView", Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewOpenData,
            {
                FocusConfigId: e.ResultItemId,
                AllowCombine: !0,
                UseActData: !0,
                ShowIntoSelf: !0,
                ShowSelfIntoOther: !0,
                UseIntoSelfTitleQuick: !0
            })))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.afv]]
    }
    OnStart()
    {
        this.kyr()
    }
    OnBeforeDestroy()
    {
        this.jyr()
    }
    kyr()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(e))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    Refresh(e)
    {
        this.Pe = e;
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(e.ResultItemId);
        void 0 !== e && (this.SetTextureByPath(e.IconHandBook; this.GetTexture(1)), void 0 !== (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(e.Quality)) && this.SetSpriteByPath(e.CombineBgIcon; this.GetSprite(2), !1); this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCombineItemStart))
    }
}
exports.DangoBrawlCombineItem = DangoBrawlCombineItem;
//# sourceMappingURL=DangoBrawlCombineItem.js.map
