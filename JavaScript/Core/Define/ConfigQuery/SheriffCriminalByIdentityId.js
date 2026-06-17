"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSheriffCriminalByIdentityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SheriffCriminal_1 = require("../Config/SheriffCriminal"),
    DB = "db_sheriff.db",
    FILE = "m.明慎台系统.xlsx",
    TABLE = "SheriffCriminal",
    COMMAND = "select BinData from `SheriffCriminal` where InitIdentityId=?",
    KEY_PREFIX = "SheriffCriminalByIdentityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffCriminalByIdentityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffCriminalByIdentityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configSheriffCriminalByIdentityId.GetConfigList(";
exports.configSheriffCriminalByIdentityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            o = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (n) {
                var e = KEY_PREFIX + `#${i})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["InitIdentityId", i]))
                        break;
                    var f = void 0;
                    if ([o, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "InitIdentityId", i
                        ]), !o) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    f = SheriffCriminal_1.SheriffCriminal.getRootAsSheriffCriminal(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(f.buffer)));
                    r.push(f)
                }
                return n && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SheriffCriminalByIdentityId.js.map
