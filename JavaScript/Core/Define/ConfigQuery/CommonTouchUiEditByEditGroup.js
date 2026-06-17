"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configCommonTouchUiEditByEditGroup = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    CommonTouchUiEdit_1 = require("../Config/CommonTouchUiEdit"),
    DB = "db_commontouchuiedit.db",
    FILE = "y.移动端活动玩法主界面键位配置.xlsx",
    TABLE = "CommonTouchUiEdit",
    COMMAND = "select BinData from `CommonTouchUiEdit` where EditGroup=?",
    KEY_PREFIX = "CommonTouchUiEditByEditGroup",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configCommonTouchUiEditByEditGroup.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configCommonTouchUiEditByEditGroup.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configCommonTouchUiEditByEditGroup.GetConfigList(";
exports.configCommonTouchUiEditByEditGroup = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var C = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (e) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const e = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["EditGroup", o]))
                        break;
                    var m = void 0;
                    if ([n, m] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["EditGroup",
                        o]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    m = CommonTouchUiEdit_1.CommonTouchUiEdit.getRootAsCommonTouchUiEdit(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(m.buffer)));
                    e.push(m)
                }
                return i && (C = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, e, e.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=CommonTouchUiEditByEditGroup.js.map
